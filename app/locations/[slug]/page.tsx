import { notFound } from "next/navigation";
import { PublicShell } from "@/components/marketing/public-shell";
import { CreativeCard } from "@/components/marketplace/creative-card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty";
import { readSession } from "@/lib/auth/session";
import { favoriteIdsFor, getLocation, searchCreatives } from "@/lib/db/queries";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  return {
    title: location ? `Creatives in ${location.name}` : "Location",
    description: location
      ? `Photographers and videographers based in ${location.name}, Egypt. Compare portfolios and packages in EGP.`
      : undefined,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();
  const results = await searchCreatives({ location: slug, type: "both" });
  const session = await readSession();
  const saved = session ? favoriteIdsFor(session.id) : new Set<string>();

  return (
    <PublicShell>
      <Container className="py-16">
        <p className="text-[12px] uppercase tracking-[0.16em] text-slate">Location</p>
        <h1 className="mt-2 font-display text-4xl text-navy md:text-5xl">Creatives in {location.name}</h1>
        <p className="mt-4 max-w-2xl text-slate">Photographers and videographers based in {location.name}, available for work across the region.</p>
        {results.length === 0 ? (
          <div className="mt-10">
            <EmptyState title="No creatives listed here yet" body="Try Cairo, Alexandria, or Giza, or browse the full marketplace." action={{ href: "/search", label: "Search" }} />
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.map((creative) => (
              <CreativeCard key={creative.id} creative={creative} saved={saved.has(creative.id)} signedIn={Boolean(session)} />
            ))}
          </div>
        )}
      </Container>
    </PublicShell>
  );
}
