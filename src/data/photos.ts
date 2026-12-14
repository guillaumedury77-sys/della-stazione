/**
 * Photos du site.
 *
 * En attendant les photos de la pizzeria, le site utilise des photos libres de droits
 * de Pexels (licence Pexels : usage commercial autorisé, sans attribution obligatoire).
 * Pour passer aux vraies photos : déposer les fichiers dans /public/photos/ et remplacer
 * l'identifiant par le chemin, par exemple  margherita: "/photos/margherita.jpg".
 */

/** number = photo Pexels ; string = fichier local (/photos/...). */
export type PhotoRef = number | string;

const PEXELS = (id: number, w: number, h?: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${
    h ? `&h=${h}&fit=crop` : ""
  }`;

/**
 * Photos publiées par la pizzeria elle-même sur sa fiche Google Maps (auteur : « Pizzeria Della Stazione »),
 * téléchargées et recadrées dans /public/photos/maison-*.webp.
 */
export const OWNER = {
  devanture: "/photos/maison-devanture.webp",
  boite: "/photos/maison-livraison.webp",
  anchois: "/photos/maison-anchois.webp",
  tartuffo: "/photos/maison-tartuffo.webp",
  royale: "/photos/maison-royale.webp",
  laStazione: "/photos/maison-la-stazione.webp",
  spianata: "/photos/maison-spianata.webp",
} satisfies Record<string, PhotoRef>;

/** URL d'une photo à la largeur voulue (recadrée si une hauteur est donnée). */
export function photoUrl(ref: PhotoRef, w: number, h?: number): string {
  return typeof ref === "number" ? PEXELS(ref, w, h) : ref;
}

/** srcset pour les écrans haute densité. */
export function photoSrcSet(ref: PhotoRef, w: number, h?: number): string | undefined {
  if (typeof ref === "string") return undefined;
  const r = h ? h / w : undefined;
  return [1, 2]
    .map((d) => `${photoUrl(ref, w * d, r ? Math.round(w * d * r) : undefined)} ${d}x`)
    .join(", ");
}

/** Une photo par pizza (slug -> photo).
 *  Les spécialités Stazione utilisent les vraies photos de la carte papier, détourées (public/photos/). */
export const PIZZA_PHOTOS: Record<string, PhotoRef> = {
  anchois: OWNER.anchois,
  emmental: 6147834,
  margherita: 31596394,
  champignons: 17402716,
  jambon: 5531424,
  "chevre-miel": 14538481,
  thon: 6223186,
  figatelli: 774487,
  spianata: OWNER.spianata,
  merguez: 32645126,
  royale: OWNER.royale,
  saumon: 8176833,
  poulet: 5639547,
  "4-fromages": 28272163,
  armenienne: 36741918,
  kebab: 12089279,
  napoli: OWNER.anchois,
  parmigiana: 1437812,
  pollo: 5639548,
  gold: 22882528,
  parma: 5903261,
  delizioso: 36375362,
  "la-stazione": OWNER.laStazione,
  vegetariano: 5640015,
  tartuffo: OWNER.tartuffo,
  "moitie-moitie": OWNER.anchois,
  provencale: 5640015,
  pesto: 31596394,
  "stazione-fromage": "/photos/stazione-fromage.webp",
  "stazione-classique": "/photos/stazione-classique.webp",
  "stazione-special": "/photos/stazione-special.webp",
  "stazione-gold": "/photos/stazione-gold.webp",
  "stazione-legumes": "/photos/stazione-legumes.webp",
  "panuozzo-mortadella": "/photos/detoure-panuozzo.webp",
  "panuozzo-saumon": "/photos/detoure-panuozzo.webp",
  "panuozzo-veggie": "/photos/detoure-panuozzo.webp",
  "panuozzo-di-parma": "/photos/detoure-panuozzo.webp",
  "mini-emmental": 5993865,
  "mini-champignons": 6147824,
  "mini-jambon": 12529119,
  "mini-chevre-miel": 8176833,
  nutella: 33457587,
  "nutella-amande-noix": 33457587,
  "nutella-banane": 34077097,
  "calzone-nutella": 17549580,
};

export const SITE_PHOTOS = {
  hero: 18437686,
  oven: 19964784,
  pizzaiolo: 5903389,
  fire: 9419406,
  specialites: 34552181,
  delivery: OWNER.boite,
} satisfies Record<string, PhotoRef>;

/** Photo détourée (fond transparent) : affichée entière sur fond ardoise plutôt que recadrée. */
export const isCutout = (ref: PhotoRef): boolean =>
  typeof ref === "string" && (ref.startsWith("/photos/stazione-") || ref.startsWith("/photos/detoure-"));
