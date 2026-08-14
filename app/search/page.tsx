import { PublicShell } from "@/components/marketing/public-shell";
import { CreativeCard } from "@/components/marketplace/creative-card";
import { SearchForm } from "@/components/marketplace/search-form";
import { SearchFilters } from "@/components/marketplace/search-filters";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty";
import { readSession } from "@/lib/auth/session";
import { favoriteIdsFor, getCategories, getLocations, searchCreatives } from "@/lib/db/queries";
import { parseSearchParams } from "@/lib/search-params";
import { analytics } from "@/lib/analytics/port";

export const metadata = {
  title: "Find a Creative",
  description: "Search photographers and videographers in Egypt by category, city, and date. Packages shown in EGP.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const query = parseSearchParams(raw);
  const [results, categories, locations, session] = await Promise.all([
    searchCreatives(query),
    Promise.resolve(getCategories()),
    Promise.resolve(getLocations()),
    readSession(),
  ]);
  analytics.track({ name: "search_results_viewed", props: { count: results.length } });
  const saved = session ? favoriteIdsFor(session.id) : new Set<string>();

  return (
    <PublicShell>
      <Container className="py-10 md:py-14">
        <p className="text-[12px] uppercase tracking-[0.16em] text-slate">Marketplace</p>
        <h1 className="mt-2 font-display text-4xl text-navy">Find a creative</h1>
        <div className="mt-8">
          <SearchForm categories={categories} locations={locations} defaults={query} variant="inline" />
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
          <SearchFilters query={query} />
          <div>
            <p className="text-[14px] text-slate">{results.length} creatives</p>
            {results.length === 0 ? (
              <div className="mt-6">
                <EmptyState
                  title="No one matches those filters"
                  body="Widen the city, remove the date, or try a neighbouring category."
                  action={{ href: "/search", label: "Clear filters" }}
                />
              </div>
            ) : (
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {results.map((creative) => (
                  <CreativeCard
                    key={creative.id}
                    creative={creative}
                    saved={saved.has(creative.id)}
                    signedIn={Boolean(session)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </PublicShell>
  );
}
