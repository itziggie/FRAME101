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
import { readSession } from "@/lib/auth/session";
import { favoriteIdsFor, getProfileBundle } from "@/lib/db/queries";
import { formatMoney } from "@/lib/utils";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const bundle = getProfileBundle(slug);
  if (!bundle || bundle.creative.status !== "live") return { title: "Creative" };
  return {
    title: bundle.creative.displayName,
    description: bundle.creative.headline,
  };
}

export default async function CreativeProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bundle = getProfileBundle(slug);
  if (!bundle || bundle.creative.status !== "live") notFound();
  const session = await readSession();
  const saved = session ? favoriteIdsFor(session.id).has(bundle.creative.id) : false;
  const { creative, location, packages, items, reviews, blocks, verifications } = bundle;

  return (
    <PublicShell>
      <div className="relative h-[56vh] min-h-[360px] md:h-[70vh]">
        <Image src={creative.heroMediaUrl} alt={creative.displayName} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 to-transparent" />
      </div>
      <Container className="relative -mt-20 pb-24 md:-mt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex items-end gap-5">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-mist">
                {creative.profilePhotoUrl ? (
                  <Image src={creative.profilePhotoUrl} alt="" fill className="object-cover" />
                ) : null}
              </div>
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-4xl text-navy md:text-5xl">{creative.displayName}</h1>
                  {verifications.length ? <VerifiedBadge /> : null}
                </div>
                <p className="mt-2 text-slate">
                  {location?.name} · {creative.headline}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-y border-silver py-5 text-[14px] text-slate">
              <span>{creative.yearsExperience} years</span>
              <span>{creative.completedBookingsCount} bookings</span>
              <span>{creative.ratingCount ? `★ ${creative.ratingAvg.toFixed(1)} (${creative.ratingCount})` : "New"}</span>
              {creative.responseRate > 0 ? <span>{creative.responseRate}% response</span> : null}
              <SaveButton creativeId={creative.id} saved={saved} signedIn={Boolean(session)} />
            </div>

            <nav className="mt-8 flex flex-wrap gap-5 text-[14px] text-slate">
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#packages">Packages</a>
              <a href="#availability">Availability</a>
              <a href="#reviews">Reviews</a>
            </nav>

            <section id="work" className="mt-12">
              <h2 className="font-display text-3xl text-navy">Work</h2>
              <div className="mt-6">
                <PortfolioGrid items={items} />
              </div>
            </section>

            <section id="about" className="mt-16 max-w-2xl">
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

            <section id="packages" className="mt-16">
              <h2 className="font-display text-3xl text-navy">Packages</h2>
              <div className="mt-6 grid gap-4">
                {packages.map((pkg) => (
                  <div key={pkg.id} className="border border-silver p-6">
                    <div className="flex items-baseline justify-between gap-4">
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

            <section id="availability" className="mt-16">
              <h2 className="font-display text-3xl text-navy">Availability</h2>
              <p className="mt-3 text-slate">
                Typically weekdays. Held or unavailable dates:{" "}
                {blocks.length ? blocks.map((b) => b.date).join(", ") : "none listed this month."}
              </p>
            </section>

            <section id="reviews" className="mt-16">
              <h2 className="font-display text-3xl text-navy">Reviews</h2>
              <div className="mt-6 space-y-8">
                {reviews.length === 0 ? <p className="text-slate">No verified reviews yet.</p> : null}
                {reviews.map((review) => (
                  <article key={review.id} className="border-t border-silver pt-6">
                    <p className="font-display text-2xl leading-snug text-navy">“{review.body}”</p>
                    <p className="mt-3 text-[13px] text-slate">
                      ★ {review.overall}.0 · Verified booking · {new Date(review.createdAt).toLocaleDateString("en-GB")}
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

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-silver bg-white p-6">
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
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-silver bg-white p-3 lg:hidden">
        <div className="flex gap-2">
          <Button href={`#packages`} className="flex-1">
            Request Booking
          </Button>
          <Button href={`/login?next=/creatives/${creative.slug}`} variant="secondary" className="flex-1">
            Message
          </Button>
        </div>
      </div>
    </PublicShell>
  );
}

