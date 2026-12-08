/**
 * Carte affichée sur le site. Le contenu vient de content.ts (admin Sanity ou carte d'origine) :
 * ce fichier ne contient que les catégories et les fonctions d'affichage.
 */
import { CATEGORIES, type Category, type CategoryId, type Shape } from "./categories";
import { CONTENT } from "./content";
import type { Pizza } from "./content-types";
import { BASES } from "./ingredients";

export { CATEGORIES, type Category, type CategoryId, type Shape };
export type { Pizza, Produit, Formule } from "./content-types";

export const PIZZAS: Pizza[] = CONTENT.pizzas;
export const DESSERTS = CONTENT.desserts;
export const BOISSONS = CONTENT.boissons;
export const FORMULES = CONTENT.offres.formules;

export const getCategory = (id: CategoryId): Category => {
  const c = CATEGORIES.find((cat) => cat.id === id);
  if (!c) throw new Error(`Catégorie inconnue : ${id}`);
  return c;
};

export const getPizza = (slug: string): Pizza | undefined => PIZZAS.find((p) => p.slug === slug);

export const pizzasIn = (id: CategoryId): Pizza[] => PIZZAS.filter((p) => p.category === id);

export const shapeOf = (p: Pizza): Shape => p.shape ?? getCategory(p.category).shape;

export const isVegetarian = (p: Pizza): boolean => p.vegetarian;

export const baseLabel = (p: Pizza): string | undefined => (p.base ? BASES[p.base].label : undefined);

/** Liste lisible des ingrédients, telle qu'affichée sur la carte. */
export function ingredientLine(p: Pizza): string {
  const parts: string[] = [];
  if (p.base && p.base !== "choix") parts.push(BASES[p.base].label);
  parts.push(...p.toppings);
  let line = parts.join(", ");
  if (p.afterBake.length) {
    line += `${line ? ", " : ""}après cuisson ${p.afterBake.join(", ")}`;
  }
  return line.charAt(0).toUpperCase() + line.slice(1);
}

const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
/** 12.5 -> « 12,50 € » ; 10 -> « 10 € » */
export const formatPrice = (n: number): string =>
  Number.isInteger(n) ? `${n} €` : euro.format(n).replace(/ | /g, " ");
