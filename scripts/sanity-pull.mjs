#!/usr/bin/env node
/**
 * Récupère le contenu de l'admin Sanity avant chaque build (lancé automatiquement par « npm run build »).
 *
 * - Écrit src/data/cms.generated.json (lu par src/data/content.ts).
 * - Télécharge les photos dans public/cms/ : le site les sert lui-même, sans dépendre de Sanity.
 * - Si GOOGLE_PLACES_API_KEY est défini, remplace la note et le nombre d'avis par ceux de Google.
 *
 * Variables d'environnement (Cloudflare Pages > Settings > Variables) :
 *   SANITY_PROJECT_ID        identifiant du projet Sanity (sans lui, le site garde la carte d'origine)
 *   SANITY_DATASET           « production » par défaut
 *   GOOGLE_PLACES_API_KEY    facultatif, clé Google Maps Platform (API Places New)
 *   GOOGLE_PLACE_ID          facultatif, identifiant Google de la fiche (sinon recherché automatiquement)
 */
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_JSON = join(root, "src/data/cms.generated.json");
const OUT_IMG = join(root, "public/cms");

const projectId = process.env.SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || "production";
const API_VERSION = "2025-02-19";
const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

const log = (msg) => console.log(`[admin] ${msg}`);

if (!projectId) {
  log("SANITY_PROJECT_ID non défini : le site utilise la carte d'origine (src/data/defaults.ts).");
  process.exit(0);
}

// ——— Requête

const PHOTO = `photo{crop, hotspot, asset->{_id, url, metadata{hasAlpha, dimensions}}}`;
const QUERY = `{
  "infos": *[_id == "infos"][0]{phone, street, postalCode, city, tagline, services, access, instagram, uberEats, deliveroo},
  "offres": *[_id == "offres"][0]{promo, bandeau, freeDeliveryFrom,
    formules[]{qty, title, detail, deal, dealDetail, "photos": pizzasPhoto[]._ref}},
  "apparence": *[_id == "apparence"][0]{fond, accent, ardoise, titres, bandeauFond, bandeauTexte, fondPhotos,
    cadreForme, cadreCouleur, cadreEpaisseur},
  "horaires": *[_id == "horaires"][0]{message, ${JOURS.join(", ")}},
  "avis": *[_id == "avis"][0]{note, nombre, extraits[]{author, text, when}},
  "pizzas": *[_type == "pizza" && available != false && defined(name) && defined(category) && defined(price)]
    | order(orderRank asc){_id, name, "slug": slug.current, category, tip, price, priceWithCan, base, toppings, afterBake,
      vegetarian, spicy, shape, ${PHOTO}},
  "desserts": *[_type == "dessert" && available != false && defined(name) && defined(price)] | order(orderRank asc){name, price, ${PHOTO}},
  "boissons": *[_type == "boisson" && available != false && defined(name) && defined(price)] | order(orderRank asc){name, price, ${PHOTO}}
}`;

async function fetchSanity() {
  const url = new URL(`https://${projectId}.api.sanity.io/v${API_VERSION}/data/query/${dataset}`);
  url.searchParams.set("query", QUERY);
  url.searchParams.set("perspective", "published");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity a répondu ${res.status} : ${await res.text()}`);
  return (await res.json()).result;
}

// ——— Photos

/** URL de l'image recadrée comme dans l'admin (outil « recadrer »), en WebP 1200 px. */
function imageUrl(photo) {
  const { url, metadata } = photo.asset;
  const params = new URLSearchParams({ w: "1200", fm: "webp", q: "82", fit: "max" });
  const c = photo.crop;
  const dim = metadata?.dimensions;
  if (c && dim && (c.left || c.right || c.top || c.bottom)) {
    const left = Math.round(c.left * dim.width);
    const top = Math.round(c.top * dim.height);
    const width = Math.round((1 - c.left - c.right) * dim.width);
    const height = Math.round((1 - c.top - c.bottom) * dim.height);
    params.set("rect", `${left},${top},${width},${height}`);
  }
  return `${url}?${params}`;
}

let downloads = 0;
async function savePhoto(photo) {
  if (!photo?.asset?.url) return null;
  const src = imageUrl(photo);
  const name = `${photo.asset._id.replace(/^image-/, "").replace(/[^a-zA-Z0-9-]/g, "")}-${hash(src)}.webp`;
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Photo introuvable (${res.status}) : ${src}`);
  await writeFile(join(OUT_IMG, name), Buffer.from(await res.arrayBuffer()));
  downloads++;
  return { path: `/cms/${name}`, cutout: Boolean(photo.asset.metadata?.hasAlpha) };
}

function hash(s) {
  let h = 0;
  for (const ch of s) h = (Math.imul(31, h) + ch.charCodeAt(0)) | 0;
  return (h >>> 0).toString(36);
}

// ——— Mise en forme (même forme que src/data/content-types.ts)

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "pizza";

const clean = (arr) => (Array.isArray(arr) ? arr.map((s) => String(s).trim()).filter(Boolean) : []);
const strip = (o) => Object.fromEntries(Object.entries(o ?? {}).filter(([, v]) => v !== null && v !== undefined));

async function shape(r) {
  const used = new Set();
  const pizzas = [];
  /** identifiant Sanity -> adresse de la page (pour les photos des formules) */
  const slugById = new Map();
  for (const p of r.pizzas ?? []) {
    let slug = p.slug || slugify(p.name);
    for (let n = 2; used.has(slug); n++) slug = `${p.slug || slugify(p.name)}-${n}`;
    used.add(slug);
    slugById.set(p._id, slug);
    const photo = await savePhoto(p.photo);
    pizzas.push(
      strip({
        slug,
        name: p.name.trim(),
        category: p.category,
        tip: p.tip?.trim() ?? "",
        price: p.price,
        priceWithCan: p.category === "mini" ? p.priceWithCan : undefined,
        base: p.base && p.base !== "aucune" ? p.base : undefined,
        toppings: clean(p.toppings),
        afterBake: clean(p.afterBake),
        vegetarian: Boolean(p.vegetarian),
        spicy: Boolean(p.spicy),
        shape: p.shape || undefined,
        // Sans photo dans l'admin, content.ts reprend la photo d'origine ou une photo d'illustration.
        photo: photo?.path ?? null,
        cutout: photo?.cutout ?? false,
      }),
    );
  }

  const produits = async (list) => {
    const out = [];
    for (const d of list ?? []) {
      const photo = await savePhoto(d.photo);
      out.push({ name: d.name.trim(), price: d.price, photo: photo?.path ?? null });
    }
    return out;
  };

  const h = r.horaires;
  return {
    generatedAt: new Date().toISOString(),
    ...(r.infos && {
      infos: strip({ ...r.infos, services: r.infos.services && clean(r.infos.services), access: r.infos.access && clean(r.infos.access) }),
    }),
    ...(r.offres && {
      offres: strip({
        ...r.offres,
        bandeau: clean(r.offres.bandeau),
        formules: r.offres.formules?.map((f) => ({
          qty: f.qty ?? 0,
          title: f.title ?? "",
          detail: f.detail ?? "",
          deal: f.deal ?? "",
          dealDetail: f.dealDetail ?? "",
          // Pizzas masquées ou supprimées : ignorées.
          photos: (f.photos ?? []).map((id) => slugById.get(id)).filter(Boolean),
        })),
      }),
    }),
    ...(r.apparence && { apparence: strip(r.apparence) }),
    ...(h && {
      horaires: {
        message: h.message ?? "",
        ...Object.fromEntries(
          JOURS.map((j) => [
            j,
            {
              ferme: Boolean(h[j]?.ferme),
              ouverture: h[j]?.ouverture,
              fermeture: h[j]?.fermeture,
              deuxServices: Boolean(h[j]?.deuxServices),
              ouverture2: h[j]?.ouverture2,
              fermeture2: h[j]?.fermeture2,
            },
          ]),
        ),
      },
    }),
    ...(r.avis && {
      avis: strip({
        note: r.avis.note,
        nombre: r.avis.nombre,
        extraits: r.avis.extraits?.map((e) => ({ author: e.author ?? "", text: e.text ?? "", when: e.when ?? "" })),
      }),
    }),
    pizzas,
    desserts: await produits(r.desserts),
    boissons: await produits(r.boissons),
  };
}

// ——— Avis Google (facultatif)

async function googleRating() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;
  const headers = { "X-Goog-Api-Key": key, "Content-Type": "application/json" };
  let placeId = process.env.GOOGLE_PLACE_ID;
  if (!placeId) {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: { ...headers, "X-Goog-FieldMask": "places.id" },
      body: JSON.stringify({ textQuery: "Pizzeria Della Stazione, 37 rue de la Rotonde, 13001 Marseille" }),
    });
    if (!res.ok) throw new Error(`recherche Google ${res.status} : ${await res.text()}`);
    placeId = (await res.json()).places?.[0]?.id;
    if (!placeId) throw new Error("fiche Google introuvable");
    log(`Fiche Google trouvée. Pour éviter la recherche à chaque build, ajoutez GOOGLE_PLACE_ID=${placeId}`);
  }
  const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
    headers: { ...headers, "X-Goog-FieldMask": "rating,userRatingCount" },
  });
  if (!res.ok) throw new Error(`Google ${res.status} : ${await res.text()}`);
  const { rating, userRatingCount } = await res.json();
  if (typeof rating !== "number" || typeof userRatingCount !== "number") throw new Error("réponse Google incomplète");
  return { note: rating.toFixed(1).replace(".", ","), nombre: userRatingCount };
}

// ——— Programme

try {
  await rm(OUT_IMG, { recursive: true, force: true });
  await mkdir(OUT_IMG, { recursive: true });
  const content = await shape(await fetchSanity());

  try {
    const g = await googleRating();
    if (g) {
      content.avis = { ...content.avis, ...g };
      log(`Avis Google : ${g.note} sur ${g.nombre} avis (mis à jour).`);
    }
  } catch (err) {
    // La note de l'admin sert de secours : un souci côté Google ne bloque pas la mise en ligne.
    log(`Avis Google non mis à jour (${err.message}). La note saisie dans l'admin est utilisée.`);
  }

  await writeFile(OUT_JSON, JSON.stringify(content, null, 2) + "\n");
  log(
    `Contenu récupéré : ${content.pizzas.length} pizzas, ${content.desserts.length} desserts, ${content.boissons.length} boissons, ${downloads} photos.`,
  );
} catch (err) {
  // On bloque le build plutôt que de publier un site incomplet : la version en ligne reste en place.
  console.error(`[admin] Échec de la récupération du contenu : ${err.message}`);
  process.exit(1);
}
