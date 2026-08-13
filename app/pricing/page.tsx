import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">Pricing</h1>
          <p className="mt-5 text-lg text-slate">
            Customers pay the package price the creative publishes. There is no customer booking fee on Frame today.
          </p>
          <p className="mt-4 text-slate">
            When payments launch, Frame intends to take a configurable commission on completed bookings — typically around 15%, absorbed by the creative — so the number you see is the number you pay. That engine is designed, not live.
          </p>
          <p className="mt-4 text-slate">Joining as a creative is free. Featured placement and subscriptions are later products, not a requirement to be listed.</p>
        </Container>
      </Section>
    </PublicShell>
  );
}
