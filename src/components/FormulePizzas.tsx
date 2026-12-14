/**
 * Illustration d'une formule : une pile des pizzas qui y donnent droit, en photos détourées
 * (comme les spécialités Stazione), posées sur l'ardoise.
 * « 3 pizzas classiques, Anchois ou Emmental » montre l'Anchois ;
 * « 3 pizzas achetées » (toute la carte) garde la pile des spécialités Stazione.
 */
import type { Formule, Pizza } from "@/data/content-types";
import { PIZZAS } from "@/data/menu";
import { photoUrl, type PhotoRef } from "@/data/photos";

/**
 * Photos détourées faites à partir des photos de la pizzeria, pour les pizzas dont la photo de carte
 * est une photo classique. Une photo détourée envoyée depuis l'admin (fond transparent) est reconnue toute seule.
 */
const DETOUREES: Record<string, string> = {
  anchois: "/photos/detoure-anchois.webp",
};

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Catégorie citée dans le texte de la formule (« pizzas classiques » -> classiques). */
const CATEGORY_WORDS: [string, Pizza["category"]][] = [
  ["classique", "classiques"],
  ["traditionnelle", "traditionnelles"],
  ["speciale", "speciales"],
  ["stazione", "stazione"],
  ["mini", "mini"],
  ["nutella", "nutella"],
];

interface Visuel {
  src: PhotoRef;
  cutout: boolean;
}

const cutoutOf = (p: Pizza): Visuel | null =>
  p.cutout ? { src: p.photo, cutout: true } : DETOUREES[p.slug] ? { src: DETOUREES[p.slug]!, cutout: true } : null;

/** Formules valables sur toute la carte (« pizzas achetées ») : la pile des spécialités Stazione, comme avant. */
const PILE_GENERALE = ["fromage", "gold", "classique", "special", "legumes"].map((b) => ({
  src: `/photos/stazione-${b}.webp`,
  cutout: true,
}));

export function visuelsForFormule(f: Formule): Visuel[] {
  const text = norm(`${f.title} ${f.detail}`);
  const category = CATEGORY_WORDS.find(([word]) => text.includes(word))?.[1];
  if (!category) return Array.from({ length: f.qty }, (_, i) => PILE_GENERALE[i % PILE_GENERALE.length]!);
  const pool = PIZZAS.filter((p) => !category || p.category === category);
  if (pool.length === 0) return [];

  // Pizzas citées par leur nom dans la précision (« Anchois ou Emmental »), sinon toute la catégorie.
  const named = pool.filter((p) => new RegExp(`\\b${norm(p.name)}\\b`).test(norm(f.detail)));
  const candidats = named.length > 0 ? named : pool;

  // Photos détourées en priorité ; à défaut, photos rondes.
  const detourees = candidats.map(cutoutOf).filter((v): v is Visuel => v !== null);
  const base = detourees.length > 0 ? detourees : candidats.map((p) => ({ src: p.photo, cutout: false }));
  return Array.from({ length: f.qty }, (_, i) => base[i % base.length]!);
}

export function FormulePizzas({ formule }: { formule: Formule }) {
  const visuels = visuelsForFormule(formule);
  return (
    <span className="stack" aria-hidden="true" style={{ ["--n" as string]: Math.max(visuels.length, 1) }}>
      {visuels.map((v, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={photoUrl(v.src, 240)}
          alt=""
          width={120}
          height={80}
          loading="lazy"
          className={v.cutout ? undefined : "stack__round"}
          style={{ ["--i" as string]: i }}
        />
      ))}
    </span>
  );
}
