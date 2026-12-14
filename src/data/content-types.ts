/**
 * Forme du contenu modifiable du site (celui que gère l'admin Sanity).
 * Trois sources possibles, toutes de cette forme :
 * - defaults.ts : la carte d'origine (site sans admin) ;
 * - cms.generated.json : écrit par scripts/sanity-pull.mjs au moment du build, depuis l'admin ;
 * - content.ts : fusion des deux, c'est ce que lit le reste du site.
 */
import type { CategoryId, Shape } from "./categories";
import type { BaseId } from "./ingredients";
import type { PhotoRef } from "./photos";

export type Day = "lundi" | "mardi" | "mercredi" | "jeudi" | "vendredi" | "samedi" | "dimanche";

export interface Creneau {
  ferme: boolean;
  /** "HH:MM" */
  ouverture?: string;
  /** "HH:MM", "24:00" = minuit */
  fermeture?: string;
  /** Deuxième service le même jour (ex. midi puis soir). */
  deuxServices?: boolean;
  ouverture2?: string;
  fermeture2?: string;
}

export type Horaires = Record<Day, Creneau> & { message: string };

export interface Formule {
  /** Nombre de pizzas (0 : pas de nombre, par exemple « Formule Panuozzo ou Spécialité »). */
  qty: number;
  title: string;
  detail: string;
  deal: string;
  dealDetail: string;
  /** Pizzas montrées en photo (slugs), choisies dans l'admin. Vide : choix automatique. */
  photos?: string[];
}

export type FormeCadre = "rond" | "arrondi" | "carre" | "arche" | "feuille";

/** Couleurs et cadres choisis dans l'admin. Chaque case vide garde la valeur d'origine. */
export interface Apparence {
  fond?: string;
  accent?: string;
  ardoise?: string;
  titres?: string;
  bandeauFond?: string;
  bandeauTexte?: string;
  fondPhotos?: string;
  cadreForme?: FormeCadre;
  cadreCouleur?: string;
  /** Épaisseur du bord en pixels (0 : pas de bord). */
  cadreEpaisseur?: number;
}

export interface Review {
  author: string;
  text: string;
  when: string;
}

export interface Pizza {
  slug: string;
  name: string;
  category: CategoryId;
  /** Conseil court : « pour qui » est faite cette pizza. */
  tip: string;
  price: number;
  /** Prix « avec une canette » (formats mini). */
  priceWithCan?: number;
  base?: BaseId;
  /** Ingrédients, en toutes lettres (« mozzarella », « jambon »…). */
  toppings: string[];
  /** Ingrédients ajoutés à la sortie du four. */
  afterBake: string[];
  vegetarian: boolean;
  spicy: boolean;
  shape?: Shape;
  photo: PhotoRef;
  /** Photo détourée (fond transparent) : affichée entière sur l'ardoise plutôt que recadrée en rond. */
  cutout: boolean;
}

export interface Produit {
  name: string;
  price: number;
  /** null : pas de photo dans l'admin, la carte s'affiche sans image. */
  photo: PhotoRef | null;
}

export interface SiteContent {
  infos: {
    phone: string;
    street: string;
    postalCode: string;
    city: string;
    tagline: string;
    services: string[];
    access: string[];
    instagram: string;
    /** Liens de commande en ligne (vides : pas de bouton). */
    uberEats: string;
    deliveroo: string;
  };
  offres: {
    /** Ancien bandeau d'une seule phrase (remplacé par `bandeau`). */
    promo: string;
    /** Messages du bandeau du haut, affichés l'un après l'autre. */
    bandeau: string[];
    freeDeliveryFrom: number;
    formules: Formule[];
  };
  horaires: Horaires;
  apparence: Apparence;
  avis: {
    note: string;
    nombre: number;
    extraits: Review[];
  };
  pizzas: Pizza[];
  desserts: Produit[];
  boissons: Produit[];
}
