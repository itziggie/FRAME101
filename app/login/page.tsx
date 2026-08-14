import { PublicShell } from "@/components/marketing/public-shell";
import { LoginForm } from "@/components/auth/auth-forms";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export const metadata = {
  title: "Log in",
  description: "Sign in to Frame to request bookings, message creatives, and manage your studio.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const showDemo = process.env.NODE_ENV !== "production";

  return (
    <PublicShell>
      <Container narrow className="py-12 md:py-20">
        <h1 className="font-display text-4xl text-navy">Log in</h1>
        <p className="mt-3 text-slate">Use your Frame account to request bookings and message creatives.</p>
        <LoginForm next={next} showDemo={showDemo} />
        <p className="mt-6 text-[14px] text-slate">
          New here?{" "}
          <Link href="/signup" className="text-navy underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </Container>
    </PublicShell>
  );
}
