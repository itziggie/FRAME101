import { PublicShell } from "@/components/marketing/public-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Field, Input } from "@/components/ui/field";
import { loginAction } from "@/lib/auth/actions";
import { DEMO_PASSWORD } from "@/lib/db/seed-data";

export const metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <PublicShell>
      <Container narrow className="py-20">
        <h1 className="font-display text-4xl text-navy">Log in</h1>
        <p className="mt-3 text-slate">Demo accounts use the password {DEMO_PASSWORD}.</p>
        <form action={loginAction} className="mt-8 space-y-4">
          {next ? <input type="hidden" name="next" value={next} /> : null}
          <Field label="Email">
            <Input name="email" type="email" required defaultValue="amelia@frame.test" />
          </Field>
          <Field label="Password">
            <Input name="password" type="password" required defaultValue={DEMO_PASSWORD} />
          </Field>
          <Button type="submit">Log in</Button>
        </form>
        <p className="mt-6 text-[14px] text-slate">
          amelia@frame.test · sofia@frame.test · admin@frame.test
        </p>
      </Container>
    </PublicShell>
  );
}
