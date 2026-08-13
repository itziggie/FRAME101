import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/create", "/admin"] },
    sitemap: "https://frame.example/sitemap.xml",
  };
}
