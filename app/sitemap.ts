import type { MetadataRoute } from "next";
import { getCategories, getLocations, liveCreatives } from "@/lib/db/queries";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://frame.example";
  const staticRoutes = ["", "/search", "/categories", "/how-it-works", "/pricing", "/about", "/become-a-creative"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}` })),
    ...getCategories().map((c) => ({ url: `${base}/categories/${c.slug}` })),
    ...getLocations().map((l) => ({ url: `${base}/locations/${l.slug}` })),
    ...liveCreatives().map((c) => ({ url: `${base}/creatives/${c.slug}` })),
  ];
}
