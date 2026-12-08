/** Contenu par défaut : la carte d'origine, mise dans la forme commune (content-types.ts). */
import {
  BOISSONS_INITIALES,
  DESSERTS_INITIAUX,
  FORMULES_INITIALES,
  PIZZAS_INITIALES,
  type PizzaSource,
} from "./carte-initiale";
import type { Pizza, SiteContent } from "./content-types";
import { INGREDIENTS } from "./ingredients";
import { isCutout, PIZZA_PHOTOS, SITE_PHOTOS } from "./photos";

/** Végétarienne seulement si la composition est connue et ne contient ni viande ni poisson. */
const vegetarian = (p: PizzaSource) => {
  const all = [...p.toppings, ...(p.afterBake ?? [])];
  return all.length > 0 && all.every((id) => INGREDIENTS[id].diet === "veg");
};

const toPizza = (p: PizzaSource): Pizza => {
  const photo = PIZZA_PHOTOS[p.slug] ?? SITE_PHOTOS.hero;
  return {
    slug: p.slug,
    name: p.name,
    category: p.category,
    tip: p.tip,
    price: p.price,
    ...(p.priceWithCan !== undefined && { priceWithCan: p.priceWithCan }),
    ...(p.base && { base: p.base }),
    toppings: p.toppings.map((id) => INGREDIENTS[id].label),
    afterBake: (p.afterBake ?? []).map((id) => INGREDIENTS[id].label),
    vegetarian: vegetarian(p),
    spicy: Boolean(p.spicy),
    ...(p.shape && { shape: p.shape }),
    photo,
    cutout: isCutout(photo),
  };
};

const slot = (ouverture: string, fermeture: string) => ({ ferme: false, ouverture, fermeture });

export const DEFAULT_CONTENT: SiteContent = {
  infos: {
    phone: "07 64 39 80 86",
    street: "37 rue de la Rotonde",
    postalCode: "13001",
    city: "Marseille",
    tagline: "Là où les arômes racontent des histoires…",
    services: ["Sur place", "À emporter", "Livraison"],
    access: ["2 min à pied de la gare Saint-Charles", "Métro M1 et M2, arrêt Saint-Charles"],
    instagram: "",
  },
  offres: {
    promo: "Livraison gratuite dès 8 € de commande, et 3 pizzas classiques pour 25 €",
    freeDeliveryFrom: 8,
    formules: FORMULES_INITIALES,
  },
  horaires: {
    lundi: slot("16:30", "22:30"),
    mardi: slot("16:30", "22:30"),
    mercredi: slot("16:30", "22:30"),
    jeudi: slot("16:30", "22:30"),
    vendredi: slot("16:30", "23:00"),
    samedi: slot("16:30", "23:00"),
    dimanche: slot("16:30", "23:00"),
    message: "",
  },
  avis: {
    note: "4,8",
    nombre: 436,
    // Extraits d'avis Google réels (fiche Google Maps, relevés le 8 décembre 2026). À faire valider par le gérant.
    extraits: [
      { author: "Zara S.", text: "La pizza la plus délicieuse et la plus fraîche que j'ai jamais goûtée.", when: "Visité en août" },
      { author: "Anahit G.", text: "La pâte est légère, moelleuse et parfaitement préparée.", when: "Visité en novembre 2025" },
      { author: "Simon P.", text: "Pizza excellente, hâte de goûter le reste de la carte !", when: "Visité en novembre" },
    ],
  },
  pizzas: PIZZAS_INITIALES.map(toPizza),
  desserts: DESSERTS_INITIAUX,
  boissons: BOISSONS_INITIALES,
};
