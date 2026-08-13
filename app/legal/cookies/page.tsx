import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Cookies" };

export default function CookiesPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">Cookies</h1>
          <p className="mt-6 text-slate">Frame uses a single essential session cookie to keep you signed in. We do not run advertising pixels in this release.</p>
        </Container>
      </Section>
    </PublicShell>
  );
}
