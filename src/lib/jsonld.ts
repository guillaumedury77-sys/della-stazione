import { BOISSONS, CATEGORIES, DESSERTS, ingredientLine, pizzasIn } from "@/data/menu";
import { site } from "@/data/site";

const DAY_EN: Record<string, string> = {
  lundi: "Monday",
  mardi: "Tuesday",
  mercredi: "Wednesday",
  jeudi: "Thursday",
  vendredi: "Friday",
  samedi: "Saturday",
  dimanche: "Sunday",
};

/** Données structurées schema.org (Restaurant + carte) pour Google et les assistants IA. */
export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    url: site.url,
    telephone: site.phoneIntl,
    servesCuisine: ["Pizza", "Italienne"],
    priceRange: "€",
    acceptsReservations: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.googleMapsUrl,
    openingHoursSpecification: site.opening.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: s.days.map((d) => DAY_EN[d]),
      opens: s.opens,
      closes: s.closes === "24:00" ? "23:59" : s.closes,
    })),
    hasMenu: {
      "@type": "Menu",
      name: "La carte",
      hasMenuSection: [
        ...CATEGORIES.map((c) => ({
          "@type": "MenuSection",
          name: c.name,
          hasMenuItem: pizzasIn(c.id).map((p) => ({
            "@type": "MenuItem",
            name: p.name,
            description: ingredientLine(p),
            url: `${site.url}/pizzas/${p.slug}/`,
            offers: { "@type": "Offer", price: p.price.toFixed(2), priceCurrency: "EUR" },
          })),
        })),
        {
          "@type": "MenuSection",
          name: "Desserts et boissons",
          hasMenuItem: [...DESSERTS, ...BOISSONS].map((d) => ({
            "@type": "MenuItem",
            name: d.name,
            offers: { "@type": "Offer", price: d.price.toFixed(2), priceCurrency: "EUR" },
          })),
        },
      ],
    },
  };
}

export const jsonLdScript = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
