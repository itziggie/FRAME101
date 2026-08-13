import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

export default function NotFound() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">This page is not here</h1>
          <p className="mt-4 text-slate">The work you were looking for may have moved, or never went live.</p>
          <div className="mt-8">
            <Button href="/search">Find a Creative</Button>
          </div>
        </Container>
      </Section>
    </PublicShell>
  );
}
