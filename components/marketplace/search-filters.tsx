import Link from "next/link";
import type { SearchQuery } from "@/lib/types";
import { searchQueryString } from "@/lib/search-params";

function href(query: SearchQuery, patch: Partial<SearchQuery>) {
  return `/search?${searchQueryString({ ...query, ...patch })}`;
}

export function SearchFilters({ query }: { query: SearchQuery }) {
  return (
    <aside className="h-fit border border-silver bg-ice p-5">
      <p className="text-[12px] uppercase tracking-[0.14em] text-slate">Refine</p>
      <div className="mt-5 space-y-5 text-[14px]">
        <div>
          <p className="mb-2 text-slate">Sort</p>
          <div className="flex flex-col gap-1.5">
            {[
              ["recommended", "Recommended"],
              ["rating", "Rating"],
              ["price_asc", "Price, low to high"],
              ["price_desc", "Price, high to low"],
            ].map(([value, label]) => (
              <Link
                key={value}
                href={href(query, { sort: value as SearchQuery["sort"] })}
                className={query.sort === value || (!query.sort && value === "recommended") ? "text-navy" : "text-slate"}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-slate">Budget, from</p>
          <div className="flex flex-col gap-1.5">
            {[
              [undefined, "Any"],
              [30000, "Under £300"],
              [60000, "Under £600"],
              [100000, "Under £1,000"],
            ].map(([max, label]) => (
              <Link key={String(label)} href={href(query, { maxPrice: max as number | undefined })} className="text-slate hover:text-navy">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Link href={href(query, { minRating: query.minRating ? undefined : 4.8 })} className="text-slate hover:text-navy">
            {query.minRating ? "Clear rating filter" : "Rating 4.8+"}
          </Link>
          <Link href={href(query, { drone: !query.drone })} className="text-slate hover:text-navy">
            {query.drone ? "Drone: on" : "Drone available"}
          </Link>
          <Link href={href(query, { studio: !query.studio })} className="text-slate hover:text-navy">
            {query.studio ? "Studio: on" : "Studio available"}
          </Link>
          <Link href={href(query, { travel: !query.travel })} className="text-slate hover:text-navy">
            {query.travel ? "Travel: on" : "Travels"}
          </Link>
        </div>
      </div>
    </aside>
  );
}
