/** Catégories de la carte (fixes : l'admin propose la même liste). */

export type CategoryId = "mini" | "classiques" | "traditionnelles" | "speciales" | "stazione" | "panuozzo" | "nutella";
export type Shape = "round" | "boat" | "calzone" | "panuozzo";

export interface Category {
  id: CategoryId;
  name: string;
  intro: string;
  shape: Shape;
}

export const CATEGORIES: Category[] = [
  { id: "classiques", name: "Classiques", intro: "", shape: "round" },
  {
    id: "traditionnelles",
    name: "Traditionnelles",
    intro: "Sauce tomate ou crème fraîche, au choix.",
    shape: "round",
  },
  { id: "speciales", name: "Spéciales", intro: "", shape: "round" },
  {
    id: "stazione",
    name: "Spécialités Stazione",
    intro: "La croûte est généreusement fourrée à la mozzarella.",
    shape: "boat",
  },
  {
    id: "panuozzo",
    name: "Panuozzo",
    intro: "Pains à pizza maison, préparés chaque jour.",
    shape: "panuozzo",
  },
  { id: "mini", name: "Mini", intro: "Seule ou avec une canette.", shape: "round" },
  { id: "nutella", name: "Nos pizzas au Nutella", intro: "", shape: "round" },
];
