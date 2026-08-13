import { PublicShell } from "@/components/marketing/public-shell";
import { Container, Section } from "@/components/ui/container";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <PublicShell>
      <Section>
        <Container narrow>
          <h1 className="font-display text-4xl text-navy">Privacy</h1>
          <p className="mt-6 text-slate">We store the account details you provide, your bookings, messages, and saved creatives. Identity documents, when collected, are private and retained only as long as verification requires. This demo uses a local data store — do not submit real identity documents.</p>
        </Container>
      </Section>
    </PublicShell>
  );
}
