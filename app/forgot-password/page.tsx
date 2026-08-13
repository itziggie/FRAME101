import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">Reset password</h1>
          <p className="mt-4 text-slate">Email reset ships with the hosted auth provider. In this demo, use a seeded account or create a new one.</p>
        </Container>
      </Section>
    </PublicShell>
  );
}
