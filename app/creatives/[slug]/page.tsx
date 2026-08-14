import Image from "next/image";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/marketing/public-shell";
import { BookingForm } from "@/components/marketplace/booking-form";
import { MessageBox } from "@/components/marketplace/message-box";
import { PortfolioGrid } from "@/components/marketplace/portfolio-grid";
import { SaveButton } from "@/components/marketplace/save-button";
import { Badge, VerifiedBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty";
import { readSession } from "@/lib/auth/session";
import { favoriteIdsFor, getProfileBundle } from "@/lib/db/queries";
import { formatDate, formatMoney } from "@/lib/utils";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const bundle = getProfileBundle(slug);
  if (!bundle || bundle.creative.status !== "live") return { title: "Creative" };
  const { creative, location } = bundle;
  const description = `${creative.headline} Based in ${location?.name ?? "Egypt"}. From ${formatMoney(creative.startingPriceAmount, creative.currency)}.`;
  return {
    title: `${creative.displayName} — ${creative.headline}`,
    description,
    openGraph: {
      title: creative.displayName,
      description,
      images: creative.heroMediaUrl ? [{ url: creative.heroMediaUrl }] : undefined,
    },
  };
}

export default async function CreativeProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bundle = getProfileBundle(slug);
  if (!bundle || bundle.creative.status !== "live") notFound();
  const session = await readSession();
  const saved = session ? favoriteIdsFor(session.id).has(bundle.creative.id) : false;
  const { creative, location, packages, items, reviews, blocks, verifications } = bundle;
  const loginNext = `/login?next=/creatives/${creative.slug}`;

  return (
    <PublicShell>
      <div className="relative h-[48vh] min-h-[280px] md:h-[70vh] md:min-h-[360px]">
        <Image src={creative.heroMediaUrl} alt={`${creative.displayName} portfolio`} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 to-transparent" />
      </div>
      <Container className="relative -mt-16 pb-32 md:-mt-16 md:pb-24 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            <div className="flex items-end gap-4 md:gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-mist md:h-24 md:w-24">
                {creative.profilePhotoUrl ? (
                  <Image src={creative.profilePhotoUrl} alt="" fill className="object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 pb-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-3xl text-navy md:text-5xl">{creative.displayName}</h1>
                  {verifications.length ? <VerifiedBadge /> : null}
                </div>
                <p className="mt-2 text-[15px] text-slate md:text-base">
                  {location?.name} · {creative.headline}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-silver py-5 text-[14px] text-slate">
              <span>{creative.yearsExperience} years</span>
              <span>{creative.completedBookingsCount} bookings</span>
              <span>{creative.ratingCount ? `★ ${creative.ratingAvg.toFixed(1)} (${creative.ratingCount})` : "New"}</span>
              {creative.responseRate > 0 ? <span>{creative.responseRate}% response</span> : null}
              <SaveButton creativeId={creative.id} saved={saved} signedIn={Boolean(session)} />
            </div>

            <nav className="mt-8 flex gap-5 overflow-x-auto text-[14px] text-slate" aria-label="On this profile">
              <a href="#work" className="inline-flex min-h-11 shrink-0 items-center">Work</a>
              <a href="#about" className="inline-flex min-h-11 shrink-0 items-center">About</a>
              <a href="#packages" className="inline-flex min-h-11 shrink-0 items-center">Packages</a>
              <a href="#availability" className="inline-flex min-h-11 shrink-0 items-center">Availability</a>
              <a href="#reviews" className="inline-flex min-h-11 shrink-0 items-center">Reviews</a>
            </nav>

            <section id="work" className="mt-12 scroll-mt-24">
              <h2 className="font-display text-3xl text-navy">Work</h2>
              <div className="mt-6">
                {items.length ? <PortfolioGrid items={items} /> : <p className="text-slate">Portfolio coming soon.</p>}
              </div>
            </section>

            <section id="about" className="mt-16 max-w-2xl scroll-mt-24">
              <h2 className="font-display text-3xl text-navy">About</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-slate">{creative.about}</p>
              {creative.equipment.length ? (
                <p className="mt-6 text-[14px] text-slate">
                  <span className="text-navy">Equipment. </span>
                  {creative.equipment.join(" · ")}
                </p>
              ) : null}
              {creative.travelNote ? (
                <p className="mt-3 text-[14px] text-slate">
                  <span className="text-navy">Travel. </span>
                  {creative.travelNote}
                </p>
              ) : null}
              {creative.deliveryNote ? (
                <p className="mt-3 text-[14px] text-slate">
                  <span className="text-navy">Delivery. </span>
                  {creative.deliveryNote}
                </p>
              ) : null}
              <div className="mt-8 space-y-4">
                {creative.faqs.map((faq) => (
                  <div key={faq.question}>
                    <p className="text-[15px] text-navy">{faq.question}</p>
                    <p className="mt-1 text-[14px] text-slate">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="packages" className="mt-16 scroll-mt-24">
              <h2 className="font-display text-3xl text-navy">Packages</h2>
              <div className="mt-6 grid gap-4">
                {packages.map((pkg) => (
                  <div key={pkg.id} className="border border-silver p-5 md:p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-2xl text-navy">{pkg.name}</h3>
                      <p className="tabular text-xl text-navy">{formatMoney(pkg.priceAmount, pkg.currency)}</p>
                    </div>
                    <p className="mt-2 text-[14px] text-slate">
                      {Math.round(pkg.durationMinutes / 60)} hours · {pkg.deliveryDays}-day delivery
                    </p>
                    <ul className="mt-4 space-y-1.5 text-[14px] text-slate">
                      {pkg.inclusions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="availability" className="mt-16 scroll-mt-24">
              <h2 className="font-display text-3xl text-navy">Availability</h2>
              <p className="mt-3 text-slate">
                Typically weekdays. Held or unavailable dates:{" "}
                {blocks.length ? blocks.map((b) => b.date).join(", ") : "none listed this month."}
              </p>
            </section>

            <section id="reviews" className="mt-16 scroll-mt-24">
              <h2 className="font-display text-3xl text-navy">Reviews</h2>
              <div className="mt-6 space-y-8">
                {reviews.length === 0 ? (
                  <EmptyState title="No verified reviews yet" body="Reviews appear after a completed booking on Frame." />
                ) : null}
                {reviews.map((review) => (
                  <article key={review.id} className="border-t border-silver pt-6">
                    <p className="font-display text-2xl leading-snug text-navy">“{review.body}”</p>
                    <p className="mt-3 text-[13px] text-slate">
                      ★ {review.overall}.0 · Verified booking · {formatDate(review.createdAt)}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge>Quality {review.quality}</Badge>
                      <Badge>Communication {review.communication}</Badge>
                      <Badge>Professionalism {review.professionalism}</Badge>
                    </div>
                    {review.creativeReply ? (
                      <p className="mt-4 text-[14px] text-slate">Reply — {review.creativeReply}</p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside id="book" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-silver bg-white p-5 md:p-6">
              <p className="text-[13px] text-slate">From</p>
              <p className="tabular font-display text-3xl text-navy">
                {formatMoney(creative.startingPriceAmount, creative.currency)}
              </p>
              <BookingForm slug={creative.slug} packages={packages} signedIn={Boolean(session)} />
              <MessageBox slug={creative.slug} signedIn={Boolean(session)} />
            </div>
          </aside>
        </div>
      </Container>
      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 border-t border-silver bg-white/95 p-3 backdrop-blur-sm md:bottom-0 lg:hidden">
        <div className="flex gap-2">
          <Button href={session ? "#book" : loginNext} className="min-h-12 flex-1">
            Request a booking
          </Button>
          <Button href={session ? "#book" : loginNext} variant="secondary" className="min-h-12 flex-1">
            Message
          </Button>
        </div>
      </div>
    </PublicShell>
  );
}
