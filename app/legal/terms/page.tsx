import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">Terms of use</h1>
          <p className="mt-6 text-slate">Draft terms for the Frame marketplace. Counsel will replace this before a public launch. By using the site you agree to use it lawfully, not to scrape portfolios, and not to treat inquiries as a licence to harass creatives.</p>
          <p className="mt-4 text-slate">Bookings on Frame in this release are requests, not paid contracts. Off-platform payment is between the parties until the payment product ships.</p>
        </Container>
      </Section>
    </PublicShell>
  );
}
