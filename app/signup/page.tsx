import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Field, Input, Select } from "@/components/ui/field";
import { signupAction } from "@/lib/auth/actions";

export const metadata = { title: "Sign up" };

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>;
}) {
  const { intent } = await searchParams;
  return (
    <PublicShell>
      <Container narrow className="py-20">
        <h1 className="font-display text-4xl text-navy">Create an account</h1>
        <form action={signupAction} className="mt-8 space-y-4">
          <Field label="Full name">
            <Input name="fullName" required />
          </Field>
          <Field label="Email">
            <Input name="email" type="email" required />
          </Field>
          <Field label="Password">
            <Input name="password" type="password" minLength={8} required />
          </Field>
          <Field label="I am here to">
            <Select name="intent" defaultValue={intent === "creative" ? "creative" : "customer"}>
              <option value="customer">Hire a creative</option>
              <option value="creative">Offer my services</option>
              <option value="both">Both</option>
            </Select>
          </Field>
          <Button type="submit">Sign up</Button>
        </form>
      </Container>
    </PublicShell>
  );
}
