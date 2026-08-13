import type { Medium, SearchQuery } from "@/lib/types";

export function parseSearchParams(input: Record<string, string | string[] | undefined>): SearchQuery {
  const one = (key: string) => {
    const value = input[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const type = one("type");
  const sort = one("sort");

  return {
    type: type === "photography" || type === "videography" || type === "both" ? (type as Medium) : "both",
    location: one("location") || undefined,
    date: one("date") || undefined,
    category: one("category") || undefined,
    minPrice: one("min_price") ? Number(one("min_price")) : undefined,
    maxPrice: one("max_price") ? Number(one("max_price")) : undefined,
    minRating: one("min_rating") ? Number(one("min_rating")) : undefined,
    drone: one("drone") === "1",
    studio: one("studio") === "1",
    travel: one("travel") === "1",
    sort: sort === "rating" || sort === "price_asc" || sort === "price_desc" || sort === "recommended" ? sort : "recommended",
  };
}

export function searchQueryString(query: SearchQuery) {
  const params = new URLSearchParams();
  if (query.type && query.type !== "both") params.set("type", query.type);
  if (query.location) params.set("location", query.location);
  if (query.date) params.set("date", query.date);
  if (query.category) params.set("category", query.category);
  if (query.minPrice) params.set("min_price", String(query.minPrice));
  if (query.maxPrice) params.set("max_price", String(query.maxPrice));
  if (query.minRating) params.set("min_rating", String(query.minRating));
  if (query.drone) params.set("drone", "1");
  if (query.studio) params.set("studio", "1");
  if (query.travel) params.set("travel", "1");
  if (query.sort && query.sort !== "recommended") params.set("sort", query.sort);
  return params.toString();
}
