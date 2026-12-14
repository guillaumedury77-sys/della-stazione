/**
 * Informations de l'établissement.
 * Les éléments modifiables (téléphone, adresse, horaires, offres, avis) viennent de content.ts,
 * donc de l'admin quand il est branché. Le reste (nom, coordonnées GPS, liens Google) est fixe.
 */
import { CONTENT } from "./content";
import type { Day } from "./content-types";
import { formatTime } from "@/lib/time";

export type { Day } from "./content-types";
export { formatTime } from "@/lib/time";

export interface OpeningSlot {
  days: Day[];
  opens: string; // HH:MM
  closes: string; // HH:MM
}

export const DAYS: Day[] = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

const { infos, offres, horaires, avis } = CONTENT;

export interface Slot {
  opens: string;
  closes: string;
}

/** Créneaux du jour (un ou deux services), vide si la pizzeria est fermée ce jour-là. */
export function slotsFor(day: Day): Slot[] {
  const c = horaires[day];
  if (!c || c.ferme) return [];
  const slots: Slot[] = [];
  if (c.ouverture && c.fermeture) slots.push({ opens: c.ouverture, closes: c.fermeture });
  if (c.deuxServices && c.ouverture2 && c.fermeture2) slots.push({ opens: c.ouverture2, closes: c.fermeture2 });
  return slots;
}

/** « 11h30 – 14h30 et 18h – 22h30 » */
export const formatSlots = (slots: Slot[]): string =>
  slots.map((s) => `${formatTime(s.opens)} – ${formatTime(s.closes)}`).join(" et ");

/** Jours consécutifs aux horaires identiques, regroupés (« Du lundi au jeudi : 16h30 – 22h30 »). */
export interface OpeningGroup {
  days: Day[];
  label: string;
  /** Vide : fermé. */
  slots: Slot[];
}

export function openingGroups(): OpeningGroup[] {
  const key = (d: Day) => slotsFor(d).map((s) => `${s.opens}-${s.closes}`).join("|") || "ferme";
  const groups: Day[][] = [];
  for (const d of DAYS) {
    const last = groups.at(-1);
    if (last && key(last[0]!) === key(d)) last.push(d);
    else groups.push([d]);
  }
  return groups.map((days) => {
    const first = days[0]!;
    const lastDay = days.at(-1)!;
    const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
    const label =
      days.length === 1 ? cap(first) : days.length === 2 ? `${cap(first)} et ${lastDay}` : `Du ${first} au ${lastDay}`;
    return { days, label, slots: slotsFor(first) };
  });
}

/** Résumé court des horaires, pour l'accueil et le bandeau défilant. */
export function openingHeadline(): { chip: string; marquee: string; sentence: string } {
  const open = DAYS.map((d) => slotsFor(d)[0]).filter((s): s is Slot => Boolean(s));
  const sameOpening = open.length > 0 && open.every((s) => s.opens === open[0]!.opens);
  const from = sameOpening ? formatTime(open[0]!.opens) : "";
  if (open.length === 7 && sameOpening)
    return { chip: `Tous les jours dès ${from}`, marquee: `Ouvert 7 jours sur 7 dès ${from}`, sentence: `tous les jours dès ${from}` };
  if (sameOpening) return { chip: `Ouvert dès ${from}`, marquee: `Ouvert dès ${from}`, sentence: `dès ${from}` };
  return { chip: "Voir les horaires", marquee: "Horaires sur le site", sentence: "selon les horaires ci-dessous" };
}

/** ["Sur place", "À emporter", "Livraison"] -> « Sur place, à emporter ou en livraison » */
export function servicesPhrase(services: string[]): string {
  const list = services.map((s, i) => {
    const t = s.trim();
    const low = i === 0 ? t : t.charAt(0).toLowerCase() + t.slice(1);
    return /^livraison$/i.test(t) ? (i === 0 ? "En livraison" : "en livraison") : low;
  });
  if (list.length === 0) return "À emporter ou en livraison";
  return list.length === 1 ? list[0]! : `${list.slice(0, -1).join(", ")} ou ${list.at(-1)}`;
}

/** "07 64 39 80 86" -> "+33764398086" */
const toIntl = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `+33${digits.slice(1)}` : `+${digits}`;
};

/** Créneaux pour les données structurées Google (jours aux horaires identiques regroupés). */
const OPENING: OpeningSlot[] = openingGroups().flatMap((g) =>
  g.slots.map((s) => ({ days: g.days, opens: s.opens, closes: s.closes })),
);

export const site = {
  name: "Pizzeria Della Stazione",
  shortName: "Della Stazione",
  tagline: infos.tagline,
  /** Livraison gratuite à partir de ce montant de commande (€). */
  freeDeliveryFrom: offres.freeDeliveryFrom,
  /** Messages du bandeau collé en haut de toutes les pages. */
  bandeau: offres.bandeau,
  /** Commande en ligne (vide : pas de bouton). */
  uberEats: infos.uberEats,
  deliveroo: infos.deliveroo,
  description: `Pizzeria Della Stazione, ${infos.street} à ${infos.city} (${infos.postalCode}), près de la gare Saint-Charles. Pizzas classiques, traditionnelles, spéciales, spécialités Stazione, panuozzo et pizzas au Nutella. ${servicesPhrase(infos.services)}.`,
  // À remplacer par le nom de domaine définitif avant la mise en ligne.
  url: "https://www.dellastazione-marseille.fr",
  phone: infos.phone,
  phoneIntl: toIntl(infos.phone),
  address: {
    street: infos.street,
    postalCode: infos.postalCode,
    city: infos.city,
    country: "FR",
  },
  geo: { lat: 43.3016664, lng: 5.3856242 },
  googleMapsUrl:
    "https://www.google.com/maps/place/Pizzeria+Della+Stazione/@43.3016664,5.3856242,17z/data=!3m1!4b1!4m6!3m5!1s0x12c9c11eac4f54c1:0x3d18b25a6c8d7c05!8m2!3d43.3016664!4d5.3856242",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Pizzeria+Della+Stazione,+37+rue+de+la+Rotonde,+13001+Marseille",
  // Avis Google : « ,1 » ouvre la liste des avis, « ,3 » ouvre directement « Rédiger un avis ».
  googleReviewsUrl:
    "https://www.google.com/search?q=Pizzeria+Della+Stazione+Marseille#lrd=0x12c9c11eac4f54c1:0x3d18b25a6c8d7c05,1",
  writeReviewUrl:
    "https://www.google.com/search?q=Pizzeria+Della+Stazione+Marseille#lrd=0x12c9c11eac4f54c1:0x3d18b25a6c8d7c05,3",
  rating: { value: avis.note, count: avis.nombre, source: "Google" },
  services: infos.services,
  instagram: infos.instagram,
  opening: OPENING,
  /** Message exceptionnel (« Fermé le 25 décembre »), vide le plus souvent. */
  openingNote: horaires.message,
  access: infos.access,
};

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;
