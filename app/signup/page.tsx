import { PublicShell } from "@/components/marketing/public-shell";
import { SignupForm } from "@/components/auth/auth-forms";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export const metadata = {
  title: "Sign up",
  description: "Create a Frame account to hire photographers and videographers, or join as a creative.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>;
}) {
  const { intent } = await searchParams;
  return (
    <PublicShell>
      <Container narrow className="py-12 md:py-20">
        <h1 className="font-display text-4xl text-navy">Create an account</h1>
        <p className="mt-3 text-slate">Join Frame to hire a creative, or to offer your own work.</p>
        <SignupForm intent={intent} />
        <p className="mt-6 text-[14px] text-slate">
          Already have an account?{" "}
          <Link href="/login" className="text-navy underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
      </Container>
    </PublicShell>
  );
}
