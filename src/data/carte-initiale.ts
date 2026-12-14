/**
 * Carte d'origine, transcrite depuis la carte papier (mise à jour du 14 décembre 2026).
 * Sert de contenu par défaut quand l'admin Sanity n'est pas branché, et de base à l'import initial dans l'admin.
 * Une fois l'admin en service, c'est l'admin qui fait foi : ce fichier n'est plus à modifier.
 */
import type { BaseId, IngredientId } from "./ingredients";
import type { CategoryId, Shape } from "./categories";

export interface PizzaSource {
  slug: string;
  name: string;
  category: CategoryId;
  /** Conseil court : « pour qui » est faite cette pizza. */
  tip: string;
  price: number;
  /** Prix « avec une canette » (formats mini). */
  priceWithCan?: number;
  base?: BaseId;
  toppings: IngredientId[];
  /** Ingrédients ajoutés à la sortie du four. */
  afterBake?: IngredientId[];
  shape?: Shape;
  spicy?: boolean;
}

export const PIZZAS_INITIALES: PizzaSource[] = [
  // ——— Classiques
  {
    slug: "anchois",
    tip: "Pour les amateurs de saveurs franches et iodées.",
    name: "Anchois",
    category: "classiques",
    price: 10,
    base: "tomate",
    toppings: ["anchois", "capres", "olives"],
  },
  {
    slug: "emmental",
    tip: "La valeur sûre pour les petites et les grandes faims de fromage.",
    name: "Emmental",
    category: "classiques",
    price: 10,
    base: "tomate",
    toppings: ["emmentalRape", "olives"],
  },
  {
    slug: "moitie-moitie",
    tip: "Pour ceux qui hésitent entre l'Anchois et l'Emmental.",
    name: "Moitié-moitié",
    category: "classiques",
    price: 10,
    toppings: ["anchois", "emmentalRape", "olives"],
  },

  // ——— Traditionnelles
  {
    slug: "margherita",
    tip: "La plus simple de la carte, parfaite pour découvrir la pâte.",
    name: "Margherita",
    category: "traditionnelles",
    price: 11,
    base: "choix",
    toppings: ["mozzarella", "tomateCerise"],
  },
  {
    slug: "champignons",
    tip: "Douce et fondante, idéale si vous aimez les saveurs simples.",
    name: "Champignons",
    category: "traditionnelles",
    price: 12,
    base: "choix",
    toppings: ["mozzarella", "champignons"],
  },
  {
    slug: "jambon",
    tip: "Le classique qui plaît à tout le monde, enfants compris.",
    name: "Jambon",
    category: "traditionnelles",
    price: 12,
    base: "choix",
    toppings: ["mozzarella", "jambon"],
  },
  {
    slug: "chevre-miel",
    tip: "Pour les amateurs de sucré-salé.",
    name: "Chèvre miel",
    category: "traditionnelles",
    price: 12.5,
    base: "choix",
    toppings: ["mozzarella", "chevre", "miel", "noixAmandes"],
  },
  {
    slug: "thon",
    tip: "Si vous aimez les pizzas côté mer.",
    name: "Thon",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "tomateCerise", "oignons", "thon"],
  },
  {
    slug: "figatelli",
    tip: "Pour les amateurs de charcuterie corse au goût prononcé.",
    name: "Figatelli",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "figatelli", "brousse"],
  },
  {
    slug: "spianata",
    tip: "Pour ceux qui aiment quand ça pique.",
    name: "Spianata",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "spianata"],
    spicy: true,
  },
  {
    slug: "merguez",
    tip: "Pour les amateurs de saveurs relevées.",
    name: "Merguez",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "merguez", "poivrons"],
  },
  {
    slug: "royale",
    tip: "Le duo jambon et champignons, un incontournable.",
    name: "Royale",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "champignons", "jambonCuit"],
  },
  {
    slug: "saumon",
    tip: "Pour changer, côté poisson.",
    name: "Saumon",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "saumon"],
  },
  {
    slug: "poulet",
    tip: "Complète et gourmande, avec des légumes.",
    name: "Poulet",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "poulet", "poivrons"],
  },
  {
    slug: "4-fromages",
    tip: "Pour les fondus de fromage.",
    name: "4 Fromages",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "chevre", "gorgonzola"],
    afterBake: ["parmesan"],
  },
  {
    slug: "provencale",
    tip: "Pour les amateurs de légumes, sans viande.",
    name: "Provençale",
    category: "traditionnelles",
    price: 13,
    base: "choix",
    toppings: ["mozzarella", "pommesDeTerre", "poivrons", "oignons", "champignons"],
  },

  // ——— Spéciales
  {
    slug: "armenienne",
    tip: "Pour les amateurs de viande, avec oignons et poivrons.",
    name: "Arménienne",
    category: "speciales",
    price: 13.5,
    base: "tomate",
    toppings: ["viandeHachee", "mozzarella", "oignons", "poivrons"],
  },
  {
    slug: "kebab",
    tip: "Le goût du kebab, en version pizza.",
    name: "Kebab",
    category: "speciales",
    price: 13.5,
    base: "cremeSimple",
    toppings: ["mozzarella", "kebab", "oignons", "tomateFraiche"],
  },
  {
    slug: "napoli",
    tip: "Pour les amateurs d'anchois, adoucis par la mozzarella.",
    name: "Napoli",
    category: "speciales",
    price: 13.5,
    base: "tomate",
    toppings: ["mozzarella", "anchois", "capres", "olives"],
    afterBake: ["parmesanRape"],
  },
  {
    slug: "parmigiana",
    tip: "Pour les fans d'aubergine et de parmesan.",
    name: "Parmigiana",
    category: "speciales",
    price: 13.5,
    base: "tomate",
    toppings: ["mozzarella", "aubergine"],
    afterBake: ["copeauxParmesan"],
  },
  {
    slug: "pollo",
    tip: "Si vous aimez la douceur épicée du curry.",
    name: "Pollo",
    category: "speciales",
    price: 13.5,
    base: "creme",
    toppings: ["mozzarella", "poulet", "curry", "poivrons"],
  },
  {
    slug: "gold",
    tip: "Crémeuse et douce, idéale si vous préférez une base crème.",
    name: "Gold",
    category: "speciales",
    price: 13.5,
    base: "creme",
    toppings: ["mozzarella", "poulet", "champignons", "pommesDeTerre"],
  },
  {
    slug: "parma",
    tip: "Pour les amateurs de jambon de Parme.",
    name: "Parma",
    category: "speciales",
    price: 14,
    base: "tomate",
    toppings: ["aubergine"],
    afterBake: ["jambonParme", "mozzarella"],
  },
  {
    slug: "pesto",
    tip: "Fraîche et parfumée, pour les amateurs de basilic.",
    name: "Pesto",
    category: "speciales",
    price: 15,
    base: "tomate",
    toppings: ["mozzarella", "pesto", "poivrons", "tomateCerise", "stracciatella"],
  },
  {
    slug: "delizioso",
    tip: "Gourmande et réconfortante, parfaite pour les grosses faims.",
    name: "Delizioso",
    category: "speciales",
    price: 15,
    base: "creme",
    toppings: ["provola", "pommesDeTerre", "jambonCuit"],
  },
  {
    slug: "la-stazione",
    tip: "La pizza qui porte le nom de la maison.",
    name: "La Stazione",
    category: "speciales",
    price: 15,
    base: "tomate",
    toppings: ["mozzarella"],
    afterBake: ["roquette", "jambonParme", "copeauxParmesan", "tomateCerise", "balsamique"],
  },
  {
    slug: "vegetariano",
    tip: "Pour les végétariens et les amateurs de légumes.",
    name: "Vegetariano",
    category: "speciales",
    price: 15,
    base: "artichaut",
    toppings: ["mozzarella", "aubergine", "champignons", "courgettes", "poivrons", "oignons"],
  },
  {
    slug: "tartuffo",
    tip: "Pour se faire plaisir : la pizza à la truffe de la carte.",
    name: "Tartuffo",
    category: "speciales",
    price: 17,
    base: "truffe",
    toppings: ["mozzarella"],
    afterBake: ["roquette", "jambonParme", "tomateCerise", "stracciatella", "huileTruffe"],
  },

  // ——— Spécialités Stazione (la croûte est fourrée à la mozzarella)
  {
    slug: "stazione-classique",
    tip: "Pour ceux qui aiment le petit goût salé de la feta.",
    name: "Feta",
    category: "stazione",
    price: 9,
    base: "creme",
    toppings: ["emmental", "feta", "jauneOeuf"],
  },
  {
    slug: "stazione-special",
    tip: "Pour les amateurs de viande.",
    name: "Spécial",
    category: "stazione",
    price: 9,
    base: "tomate",
    toppings: ["emmental", "viandeHachee", "poivrons", "oignons", "jauneOeuf"],
  },
  {
    slug: "stazione-gold",
    tip: "Crémeuse, avec poulet et champignons.",
    name: "Gold",
    category: "stazione",
    price: 9,
    base: "creme",
    toppings: ["emmental", "poulet", "champignonsCourt", "jauneOeuf"],
  },
  {
    slug: "stazione-legumes",
    tip: "Pour les végétariens et les amateurs de légumes.",
    name: "Veggie",
    category: "stazione",
    price: 9.5,
    base: "tomate",
    toppings: ["emmental", "oignons", "poivrons", "champignonsCourt", "courgettes", "stracciatella"],
  },

  // ——— Panuozzo : pains à pizza maison, préparés chaque jour
  {
    slug: "panuozzo-mortadella",
    tip: "Le panuozzo à l'italienne, avec mortadella et stracciatella.",
    name: "Mortadella",
    category: "panuozzo",
    price: 9,
    toppings: ["mortadella", "roquette", "tomateCerise", "stracciatella", "huileOlive", "pestoOuBalsamique"],
  },
  {
    slug: "panuozzo-saumon",
    tip: "Frais et léger, pour les amateurs de saumon.",
    name: "Saumon",
    category: "panuozzo",
    price: 9,
    toppings: ["saumonCourt", "roquette", "stracciatella", "huileOuBalsamique"],
  },
  {
    slug: "panuozzo-veggie",
    tip: "Pour les végétariens et les amateurs de légumes.",
    name: "Veggie",
    category: "panuozzo",
    price: 9,
    base: "artichaut",
    toppings: ["roquette", "tomateCerise", "aubergine", "courgettes", "huileOlive", "pestoOuBalsamique"],
  },
  {
    slug: "panuozzo-di-parma",
    tip: "Pour les amateurs de jambon de Parme.",
    name: "Di Parma",
    category: "panuozzo",
    price: 9.5,
    toppings: ["jambonParme", "roquette", "tomateCerise", "copeauxParmesan", "huileOlive", "pestoOuBalsamique"],
  },

  // ——— Mini : la carte donne le goût de chaque mini (Emmental, Champignons, Jambon, Chèvre miel)
  {
    slug: "mini-emmental",
    tip: "Pour les petites faims et les enfants.",
    name: "Mini Emmental",
    category: "mini",
    price: 5.5,
    priceWithCan: 6.5,
    toppings: ["emmental"],
  },
  {
    slug: "mini-champignons",
    tip: "Pour les petites faims et les enfants.",
    name: "Mini Champignons",
    category: "mini",
    price: 6,
    priceWithCan: 7,
    toppings: ["champignons"],
  },
  {
    slug: "mini-jambon",
    tip: "Pour les petites faims et les enfants.",
    name: "Mini Jambon",
    category: "mini",
    price: 6,
    priceWithCan: 7,
    toppings: ["jambon"],
  },
  {
    slug: "mini-chevre-miel",
    tip: "Pour les petites faims et les amateurs de sucré-salé.",
    name: "Mini Chèvre miel",
    category: "mini",
    price: 6.5,
    priceWithCan: 7.5,
    toppings: ["chevre", "miel"],
  },

  // ——— Nutella
  {
    slug: "nutella",
    tip: "Pour finir le repas en douceur.",
    name: "Nutella",
    category: "nutella",
    price: 6.5,
    base: "nutella",
    toppings: [],
  },
  {
    slug: "nutella-amande-noix",
    tip: "Pour les amateurs de chocolat et de croquant.",
    name: "Nutella amande ou noix",
    category: "nutella",
    price: 7,
    base: "nutella",
    toppings: ["amandesNoix"],
  },
  {
    slug: "nutella-banane",
    tip: "Le duo chocolat et banane.",
    name: "Nutella banane",
    category: "nutella",
    price: 7.5,
    base: "nutella",
    toppings: ["banane"],
  },
  {
    slug: "calzone-nutella",
    tip: "Le dessert à partager.",
    name: "Calzone Nutella",
    category: "nutella",
    price: 10,
    base: "nutella",
    toppings: [],
    shape: "calzone",
  },
];

/** photo : identifiant Pexels (photo libre de droits), à remplacer par une photo de la pizzeria si possible. */
export const DESSERTS_INITIAUX: { name: string; price: number; photo: number | null }[] = [
  { name: "Tarte au Daim", price: 3.5, photo: 6612694 },
  { name: "Muffin", price: 3.5, photo: 4792403 },
  { name: "Tiramisu", price: 3.5, photo: null },
  { name: "Panuozzo Nutella", price: 5, photo: null },
];

export const BOISSONS_INITIALES = [
  { name: "Eau", price: 1, photo: 11860559 },
  { name: "Canette", price: 1.5, photo: 41478002 },
  { name: "Bière", price: 2, photo: 8380082 },
  { name: "Bouteille de boisson", price: 3.5, photo: 7414290 },
  { name: "Vin rouge, rosé ou blanc", price: 10, photo: 36542254 },
];

export const FORMULES_INITIALES = [
  { qty: 3, title: "pizzas classiques", detail: "Anchois ou Emmental", deal: "25 €", dealDetail: "", photos: ["anchois"] },
  { qty: 3, title: "pizzas achetées", detail: "Hors classiques", deal: "1 bouteille offerte", dealDetail: "" },
  { qty: 5, title: "pizzas achetées", detail: "Hors classiques", deal: "2 bouteilles offertes", dealDetail: "ou 1 bouteille de vin offerte" },
  {
    qty: 0,
    title: "Formule Panuozzo ou Spécialité",
    detail: "Au choix, avec une boisson 33 cl et un dessert au choix",
    deal: "11,50 €",
    dealDetail: "",
    photos: ["panuozzo-mortadella", "stazione-gold"],
  },
];
