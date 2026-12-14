/**
 * Contenu effectif du site : celui de l'admin (cms.generated.json, écrit au build) s'il existe,
 * sinon la carte d'origine. Chaque partie retombe sur la valeur d'origine si l'admin ne la fournit pas,
 * pour qu'une case vide dans l'admin ne casse jamais le site.
 */
import generated from "./cms.generated.json";
import type { SiteContent } from "./content-types";
import { DEFAULT_CONTENT as D } from "./defaults";
import { isCutout, PIZZA_PHOTOS, SITE_PHOTOS } from "./photos";

type Partial2<T> = { [K in keyof T]?: T[K] extends unknown[] ? T[K] : Partial<T[K]> };
const cms = generated as unknown as (Partial2<SiteContent> & { generatedAt?: string }) | null;

const filled = (v: unknown) => v !== undefined && v !== null && v !== "";
/** Garde les valeurs renseignées de `over`, complète avec `base`. */
function merge<T extends object>(base: T, over?: Partial<T>): T {
  if (!over) return base;
  const out = { ...base };
  for (const [k, v] of Object.entries(over)) if (filled(v)) (out as Record<string, unknown>)[k] = v;
  return out;
}
const list = <T,>(base: T[], over?: T[]) => (over && over.length > 0 ? over : base);

export const CONTENT: SiteContent = {
  infos: {
    ...merge(D.infos, cms?.infos),
    // Liens de commande : une case vide dans l'admin retire le bouton (pas de retour à la valeur d'origine).
    ...(cms && { uberEats: cms.infos?.uberEats ?? "", deliveroo: cms.infos?.deliveroo ?? "" }),
  },
  offres: (() => {
    const o = merge(D.offres, cms?.offres);
    // Ancien bandeau d'une seule phrase : repris tant que la liste de messages est vide.
    const bandeau = (cms?.offres?.bandeau ?? []).filter(Boolean);
    const promo = cms?.offres?.promo;
    return { ...o, bandeau: !cms ? D.offres.bandeau : bandeau.length ? bandeau : promo ? [promo] : [] };
  })(),
  horaires: merge(D.horaires, cms?.horaires),
  apparence: merge(D.apparence, cms?.apparence),
  avis: { ...merge(D.avis, cms?.avis), extraits: cms?.avis?.extraits ?? D.avis.extraits },
  // Une carte sans aucune pizza serait forcément une erreur : on garde alors la carte d'origine.
  pizzas: list(D.pizzas, cms?.pizzas).map((p) => {
    if (p.photo) return p;
    // Pizza sans photo dans l'admin : photo d'origine si elle existait, sinon photo d'illustration.
    const photo = PIZZA_PHOTOS[p.slug] ?? SITE_PHOTOS.hero;
    return { ...p, photo, cutout: isCutout(photo) };
  }),
  desserts: cms?.desserts ?? D.desserts,
  boissons: cms?.boissons ?? D.boissons,
};

/** true si le contenu vient de l'admin. */
export const FROM_CMS = Boolean(cms);
