/**
 * Dictionnaire des ingrédients.
 * - `label` : texte affiché.
 * - `diet` : sert à calculer automatiquement le badge « végétarien ».
 * - `glyph`, `color` : non utilisés par le site actuel (conservés pour d'éventuels pictos d'ingrédients).
 */

export type Diet = "veg" | "meat" | "fish";

export type Glyph =
  | "blob" // fromage fondu
  | "shred" // fromage râpé
  | "ring" // olive, oignon
  | "dot" // câpres, épices
  | "strip" // anchois, poivrons, kebab
  | "mushroom"
  | "slice" // charcuterie ronde, courgette, pomme de terre
  | "square" // jambon, feta, poulet
  | "half" // tomate cerise
  | "leaf" // roquette, basilic
  | "crumb" // viande hachée, thon
  | "drizzle" // miel, balsamique, huile
  | "shaving" // parmesan
  | "curl" // saumon, jambon de Parme
  | "yolk";

export interface Ingredient {
  label: string;
  diet: Diet;
  glyph: Glyph;
  color: string;
  accent?: string;
}

export const INGREDIENTS = {
  mozzarella: { label: "mozzarella", diet: "veg", glyph: "blob", color: "#FBF4E4" },
  mozzarellaFrais: { label: "mozzarella fraîche", diet: "veg", glyph: "blob", color: "#FFFBF2" },
  emmental: { label: "emmental", diet: "veg", glyph: "shred", color: "#F6D66B" },
  emmentalRape: { label: "emmental râpé", diet: "veg", glyph: "shred", color: "#F6D66B" },
  chevre: { label: "chèvre", diet: "veg", glyph: "slice", color: "#FFFDF6", accent: "#E9DEC6" },
  gorgonzola: { label: "gorgonzola", diet: "veg", glyph: "blob", color: "#EEF0E6", accent: "#6E8C88" },
  parmesan: { label: "parmesan", diet: "veg", glyph: "shaving", color: "#F1E2B0" },
  parmesanRape: { label: "parmesan râpé", diet: "veg", glyph: "dot", color: "#F4E7BD" },
  copeauxParmesan: { label: "copeaux de parmesan", diet: "veg", glyph: "shaving", color: "#F1E2B0" },
  provola: { label: "provola fumée", diet: "veg", glyph: "blob", color: "#F3DFB4", accent: "#C99A52" },
  brousse: { label: "brousse", diet: "veg", glyph: "blob", color: "#FFFFFF" },
  stracciatella: { label: "stracciatella", diet: "veg", glyph: "blob", color: "#FFFFFF" },
  feta: { label: "feta", diet: "veg", glyph: "square", color: "#FFFFFF", accent: "#E8E2D3" },

  olives: { label: "olives", diet: "veg", glyph: "ring", color: "#2B2A26" },
  capres: { label: "câpres", diet: "veg", glyph: "dot", color: "#7A8A3A" },
  champignons: { label: "champignons de Paris", diet: "veg", glyph: "mushroom", color: "#D9C3A1", accent: "#8E6E4C" },
  champignonsCourt: { label: "champignons", diet: "veg", glyph: "mushroom", color: "#D9C3A1", accent: "#8E6E4C" },
  tomateCerise: { label: "tomates cerises", diet: "veg", glyph: "half", color: "#D93A2B", accent: "#F28A6B" },
  tomateFraiche: { label: "tomate fraîche", diet: "veg", glyph: "half", color: "#E04A32", accent: "#F59A7A" },
  oignons: { label: "oignons", diet: "veg", glyph: "ring", color: "#B784A7" },
  poivrons: { label: "poivrons", diet: "veg", glyph: "strip", color: "#4E9A45", accent: "#D63C2E" },
  aubergine: { label: "aubergine maison", diet: "veg", glyph: "slice", color: "#5B3557", accent: "#D9C49B" },
  courgettes: { label: "courgettes", diet: "veg", glyph: "slice", color: "#4F7D3A", accent: "#DCE6B5" },
  pommesDeTerre: { label: "pommes de terre", diet: "veg", glyph: "slice", color: "#EED58C", accent: "#D7B762" },
  roquette: { label: "roquette", diet: "veg", glyph: "leaf", color: "#3F7A34" },
  miel: { label: "miel", diet: "veg", glyph: "drizzle", color: "#E8A21C" },
  noixAmandes: { label: "noix ou amandes", diet: "veg", glyph: "crumb", color: "#A9774A" },
  curry: { label: "curry", diet: "veg", glyph: "dot", color: "#E2A321" },
  balsamique: { label: "balsamique", diet: "veg", glyph: "drizzle", color: "#3A1F1A" },
  huileTruffe: { label: "huile d'olive à la truffe", diet: "veg", glyph: "drizzle", color: "#C9A43A" },
  jauneOeuf: { label: "jaune d'œuf", diet: "veg", glyph: "yolk", color: "#F7A21B" },
  pesto: { label: "pesto", diet: "veg", glyph: "drizzle", color: "#4E8B3A" },
  huileOlive: { label: "huile d'olive", diet: "veg", glyph: "drizzle", color: "#C9B13A" },
  pestoOuBalsamique: { label: "sauce pesto ou sauce balsamique", diet: "veg", glyph: "drizzle", color: "#4E8B3A" },
  huileOuBalsamique: { label: "huile d'olive ou sauce balsamique", diet: "veg", glyph: "drizzle", color: "#3A1F1A" },

  jambon: { label: "jambon", diet: "meat", glyph: "square", color: "#E9A3A0" },
  jambonCuit: { label: "jambon cuit", diet: "meat", glyph: "square", color: "#E9A3A0" },
  jambonParme: { label: "jambon de Parme", diet: "meat", glyph: "curl", color: "#C8524E" },
  figatelli: { label: "figatelli corse", diet: "meat", glyph: "slice", color: "#7A2A22", accent: "#B85A45" },
  spianata: { label: "spianata piquante", diet: "meat", glyph: "slice", color: "#B3322A", accent: "#E7A28E" },
  merguez: { label: "merguez", diet: "meat", glyph: "slice", color: "#8F3121", accent: "#C4573D" },
  poulet: { label: "poulet", diet: "meat", glyph: "square", color: "#E8C79A" },
  kebab: { label: "kebab", diet: "meat", glyph: "strip", color: "#8C5A33", accent: "#6E4325" },
  viandeHachee: { label: "viande hachée", diet: "meat", glyph: "crumb", color: "#6F3D25" },
  mortadella: { label: "mortadella", diet: "meat", glyph: "slice", color: "#E8A7A0" },

  anchois: { label: "anchois", diet: "fish", glyph: "strip", color: "#6B5A4A", accent: "#9C8B78" },
  thon: { label: "thon", diet: "fish", glyph: "crumb", color: "#C9A89A" },
  saumon: { label: "saumon fumé", diet: "fish", glyph: "curl", color: "#F08A5D" },
  saumonCourt: { label: "saumon", diet: "fish", glyph: "curl", color: "#F08A5D" },

  // Douceurs
  banane: { label: "banane", diet: "veg", glyph: "slice", color: "#F7E39A", accent: "#E8C75A" },
  amandesNoix: { label: "amandes ou noix", diet: "veg", glyph: "crumb", color: "#B98654" },
} as const satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof INGREDIENTS;

/** Base étalée sur la pâte : détermine la couleur de fond de l'illustration. */
export const BASES = {
  tomate: { label: "sauce tomate", color: "#C7372A" },
  creme: { label: "crème fraîche", color: "#F6EEDD" },
  cremeSimple: { label: "crème", color: "#F6EEDD" },
  truffe: { label: "crème de truffe", color: "#CDB892" },
  artichaut: { label: "crème d'artichaut", color: "#C9CF9A" },
  nutella: { label: "Nutella", color: "#5A321C" },
  choix: { label: "sauce tomate ou crème fraîche, au choix", color: "#C7372A" },
} as const;

export type BaseId = keyof typeof BASES;
