/** Catégories de la carte (fixes : l'admin propose la même liste). */

export type CategoryId = "mini" | "classiques" | "traditionnelles" | "speciales" | "stazione" | "nutella";
export type Shape = "round" | "boat" | "calzone";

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
    intro: "",
    shape: "boat",
  },
  { id: "mini", name: "Mini", intro: "Seule ou avec une canette.", shape: "round" },
  { id: "nutella", name: "Nos pizzas au Nutella", intro: "", shape: "round" },
];
