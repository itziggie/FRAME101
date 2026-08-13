import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">Journal</h1>
          <p className="mt-5 text-slate">Inspiration pieces will live here. For now, start with the work on the profiles — that is the more honest edit.</p>
        </Container>
      </Section>
    </PublicShell>
  );
}
