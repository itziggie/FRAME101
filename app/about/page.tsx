import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy md:text-5xl">About Frame</h1>
          <p className="mt-6 text-lg leading-relaxed text-slate">
            Frame exists because hiring a photographer should not mean scrolling Instagram until you lose your nerve, and being a photographer should not mean looking cheap on a freelance marketplace.
          </p>
          <p className="mt-4 leading-relaxed text-slate">
            We are building a two-sided marketplace with a simple loop: discovery, trust, conversation, booking, and — later — payment and delivery. The work on the walls is the product.
          </p>
        </Container>
      </Section>
    </PublicShell>
  );
}
