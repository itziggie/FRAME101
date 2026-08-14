import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Become a Creative" };

export default function BecomePage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <p className="text-[12px] uppercase tracking-[0.16em] text-slate">For photographers & videographers</p>
          <h1 className="mt-3 font-display text-4xl text-navy md:text-5xl">A home for a premium personal brand.</h1>
          <p className="mt-5 text-lg text-slate">
            Frame is not a race to the bottom. We list professionals who already charge for their eye — and we give them a profile, packages, and a booking inbox worthy of the work.
          </p>
          <div className="mt-8">
            <Button href="/signup?intent=creative">Apply to join</Button>
          </div>
        </Container>
      </Section>
      <Section tone="ice">
        <Container className="grid gap-10 md:grid-cols-3">
          {[
            ["Portfolio first", "Collections, not a grid of thumbnails fighting a sidebar."],
            ["You set the price", "Packages you write. No suggested EGP 200 starting rate."],
            ["Curated search", "You go live after review. Customers see fewer, better people."],
          ].map(([title, body]) => (
            <div key={title}>
              <h2 className="font-display text-2xl text-navy">{title}</h2>
              <p className="mt-3 text-slate">{body}</p>
            </div>
          ))}
        </Container>
      </Section>
    </PublicShell>
  );
}
