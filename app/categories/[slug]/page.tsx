import { notFound } from "next/navigation";
import { PublicShell } from "@/components/marketing/public-shell";
import { CreativeCard } from "@/components/marketplace/creative-card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty";
import { readSession } from "@/lib/auth/session";
import { favoriteIdsFor, getCategory, searchCreatives } from "@/lib/db/queries";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: category?.name ?? "Category", description: category?.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const results = await searchCreatives({ category: slug, type: "both" });
  const session = await readSession();
  const saved = session ? favoriteIdsFor(session.id) : new Set<string>();

  return (
    <PublicShell>
      <Container className="py-16">
        <p className="text-[12px] uppercase tracking-[0.16em] text-slate">Category</p>
        <h1 className="mt-2 font-display text-4xl text-navy md:text-5xl">{category.name}</h1>
        <p className="mt-4 max-w-2xl text-slate">{category.description}</p>
        {results.length === 0 ? (
          <div className="mt-10">
            <EmptyState title="No creatives here yet" body="This category is open. Try search, or another city." action={{ href: "/search", label: "Search" }} />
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
