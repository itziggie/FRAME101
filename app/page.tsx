import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "@/components/marketing/public-shell";
import { CreativeCard } from "@/components/marketplace/creative-card";
import { SearchForm } from "@/components/marketplace/search-form";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { readSession } from "@/lib/auth/session";
import { favoriteIdsFor, featuredCreatives, getCategories, getLocations } from "@/lib/db/queries";

const hero =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=80";

export default async function HomePage() {
  const [categories, locations, featured, session] = await Promise.all([
    Promise.resolve(getCategories()),
    Promise.resolve(getLocations()),
    Promise.resolve(featuredCreatives()),
    readSession(),
  ]);
  const saved = session ? favoriteIdsFor(session.id) : new Set<string>();

  return (
    <PublicShell overlayHeader>
      <section className="relative min-h-[88vh] text-white">
        <Image src={hero} alt="A wedding photographed in natural light" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/50 to-midnight/20" />
        <Container className="relative flex min-h-[88vh] flex-col justify-end pb-16 pt-32 md:pb-20">
          <p className="text-[12px] uppercase tracking-[0.18em] text-soft">A curated marketplace</p>
          <h1 className="mt-4 max-w-3xl font-display text-[40px] leading-[1.1] md:text-[64px] md:leading-[1.05]">
            Find the perfect photographer or videographer for your moment.
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
            Discover talented creatives, explore their work, compare packages, and book with confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/search" variant="inverse">
              Find a Creative
            </Button>
            <Button href="/become-a-creative" variant="inverseOutline">
              Join as a Creative
            </Button>
          </div>
          <div className="mt-10 max-w-5xl">
            <SearchForm categories={categories} locations={locations} />
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <p className="text-[12px] uppercase tracking-[0.16em] text-slate">What we stand behind</p>
          <div className="mt-6 grid gap-10 md:grid-cols-3">
            {[
              ["Verified talent", "Identity, portfolio, and completed work — shown quietly, not as a sticker wall."],
              ["Packages, not mystery rates", "See what a sitting actually includes before you write."],
              ["The booking stays on Frame", "Request, accept, message, and review in one thread."],
            ].map(([title, body]) => (
              <div key={title}>
                <h2 className="font-display text-2xl text-navy">{title}</h2>
                <p className="mt-3 text-slate">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ice">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-slate">Featured</p>
              <h2 className="mt-2 font-display text-3xl text-navy md:text-4xl">Creatives we would hire</h2>
            </div>
            <Link href="/search" className="hidden text-[14px] text-indigo md:inline">
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((creative) => (
              <CreativeCard
                key={creative.id}
                creative={creative}
                saved={saved.has(creative.id)}
                signedIn={Boolean(session)}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="font-display text-3xl text-navy md:text-4xl">What are you planning?</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`} className="group relative block aspect-[16/10] overflow-hidden">
                <Image
                  src={category.heroImageUrl}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-midnight/35" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-display text-2xl">{category.name}</p>
                  <p className="mt-1 text-[13px] text-white/80">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="navy">
        <Container className="grid gap-12 md:grid-cols-3">
          {[
            ["01", "Search with intent", "Need, place, date. Then judge the work — not a star average in isolation."],
            ["02", "Request a date", "Choose a package. Write the brief once. The creative accepts or declines with a reason."],
            ["03", "Leave proof", "After the shoot, a verified review. The next person can trust more than a caption."],
          ].map(([n, title, body]) => (
            <div key={n}>
              <p className="text-[12px] tracking-[0.16em] text-soft">{n}</p>
              <h3 className="mt-3 font-display text-2xl">{title}</h3>
              <p className="mt-3 text-white/75">{body}</p>
            </div>
          ))}
        </Container>
      </Section>
    </PublicShell>
  );
}
