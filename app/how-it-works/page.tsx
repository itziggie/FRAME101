import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

export const metadata = {
  title: "How it works",
  description: "Search, request a booking, message, and leave a verified review. Frame does not collect payment yet.",
};

export default function HowItWorksPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <p className="text-[12px] uppercase tracking-[0.16em] text-slate">How it works</p>
          <h1 className="mt-3 font-display text-4xl text-navy md:text-5xl">Hire like a studio. Not like a directory.</h1>
          <p className="mt-5 text-lg text-slate">Frame is a transactional marketplace. The booking is the object — from the first request to the review that follows.</p>
        </Container>
      </Section>
      <Section tone="ice">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-navy">For customers</h2>
            <ol className="mt-6 space-y-5 text-slate">
              <li><strong className="text-navy">Search.</strong> Need, place, date, category.</li>
              <li><strong className="text-navy">Judge the work.</strong> Portfolios first. Packages in the open.</li>
              <li><strong className="text-navy">Request.</strong> One page. The creative accepts or declines.</li>
              <li><strong className="text-navy">Shoot, then review.</strong> Only completed bookings leave public proof.</li>
            </ol>
          </div>
          <div>
            <h2 className="font-display text-3xl text-navy">For creatives</h2>
            <ol className="mt-6 space-y-5 text-slate">
              <li><strong className="text-navy">Build a profile</strong> that looks like your studio, not a gig card.</li>
              <li><strong className="text-navy">Set packages and dates.</strong> You decide the work you take.</li>
              <li><strong className="text-navy">We verify</strong> before you appear in search.</li>
              <li><strong className="text-navy">Accept, deliver, collect a review.</strong> Payments arrive in a later release.</li>
            </ol>
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="flex flex-wrap gap-3">
          <Button href="/search">Find a Creative</Button>
          <Button href="/become-a-creative" variant="secondary">Join as a Creative</Button>
        </Container>
      </Section>
    </PublicShell>
  );
}
