import type { MetadataRoute } from "next";
import { PIZZAS } from "@/data/menu";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...PIZZAS.map((p) => ({ url: `${site.url}/pizzas/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site.url}/mentions-legales/`, changeFrequency: "yearly", priority: 0.1 },
  ];
}
