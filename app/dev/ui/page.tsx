import { Button } from "@/components/ui/button";
import { Badge, VerifiedBadge } from "@/components/ui/badge";
import { Field, Input } from "@/components/ui/field";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Design primitives" };

export default function DevUiPage() {
  return (
    <Section>
      <Container>
        <h1 className="font-display text-4xl text-navy">Frame primitives</h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div className="mt-6 flex gap-2">
          <Badge>Mist</Badge>
          <VerifiedBadge />
        </div>
        <div className="mt-6 max-w-sm">
          <Field label="Example">
            <Input placeholder="Ice and silver" />
          </Field>
        </div>
      </Container>
    </Section>
  );
}
