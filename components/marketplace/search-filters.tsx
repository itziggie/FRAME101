"use client";

import { useState } from "react";
import Link from "next/link";
import type { SearchQuery } from "@/lib/types";
import { searchQueryString } from "@/lib/search-params";
import { egp } from "@/lib/config/market";
import { cn } from "@/lib/utils";

function href(query: SearchQuery, patch: Partial<SearchQuery>) {
  return `/search?${searchQueryString({ ...query, ...patch })}`;
}

function FilterBody({ query, onNavigate }: { query: SearchQuery; onNavigate?: () => void }) {
  return (
    <div className="space-y-5 text-[14px]">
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
              onClick={onNavigate}
              className={cn(
                "flex min-h-11 items-center",
                query.sort === value || (!query.sort && value === "recommended") ? "text-navy" : "text-slate",
              )}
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
            [egp(3000), "Under EGP 3,000"],
            [egp(8000), "Under EGP 8,000"],
            [egp(15000), "Under EGP 15,000"],
          ].map(([max, label]) => (
            <Link
              key={String(label)}
              href={href(query, { maxPrice: max as number | undefined })}
              onClick={onNavigate}
              className="flex min-h-11 items-center text-slate hover:text-navy"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex flex-col">
        <Link href={href(query, { minRating: query.minRating ? undefined : 4.8 })} onClick={onNavigate} className="flex min-h-11 items-center text-slate hover:text-navy">
          {query.minRating ? "Clear rating filter" : "Rating 4.8+"}
        </Link>
        <Link href={href(query, { drone: !query.drone })} onClick={onNavigate} className="flex min-h-11 items-center text-slate hover:text-navy">
          {query.drone ? "Drone: on" : "Drone available"}
        </Link>
        <Link href={href(query, { studio: !query.studio })} onClick={onNavigate} className="flex min-h-11 items-center text-slate hover:text-navy">
          {query.studio ? "Studio: on" : "Studio available"}
        </Link>
        <Link href={href(query, { travel: !query.travel })} onClick={onNavigate} className="flex min-h-11 items-center text-slate hover:text-navy">
          {query.travel ? "Travel: on" : "Travels"}
        </Link>
      </div>
    </div>
  );
}

export function SearchFilters({ query }: { query: SearchQuery }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="flex min-h-11 w-full items-center justify-center border border-silver bg-white text-[14px] text-navy lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        Filters & sort
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" className="absolute inset-0 bg-midnight/40" aria-label="Close filters" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto border-t border-silver bg-white px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[12px] uppercase tracking-[0.14em] text-slate">Refine</p>
              <button type="button" className="min-h-11 px-2 text-[14px] text-navy" onClick={() => setOpen(false)}>
                Done
              </button>
            </div>
            <FilterBody query={query} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
      <aside className="hidden h-fit border border-silver bg-ice p-5 lg:block">
        <p className="text-[12px] uppercase tracking-[0.14em] text-slate">Refine</p>
        <div className="mt-5">
          <FilterBody query={query} />
        </div>
      </aside>
    </>
  );
}
