import Link from "next/link";
import { logoutAction } from "@/lib/auth/actions";
import type { SessionUser } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MobileNav } from "@/components/marketing/mobile-nav";

export function Header({
  user,
  variant = "solid",
}: {
  user: SessionUser | null;
  variant?: "solid" | "overlay";
}) {
  const overlay = variant === "overlay";

  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30 text-white"
          : "sticky top-0 z-30 border-b border-silver bg-white/95 backdrop-blur-sm"
      }
    >
      <Container className="flex h-16 items-center justify-between md:h-[72px]">
        <Link href="/" className="font-display text-[22px] tracking-tight">
          Frame
        </Link>
        <nav className="hidden items-center gap-8 text-[14px] md:flex">
          <Link href="/search" className={overlay ? "text-white/85 hover:text-white" : "text-slate hover:text-navy"}>
            Find a Creative
          </Link>
          <Link href="/categories" className={overlay ? "text-white/85 hover:text-white" : "text-slate hover:text-navy"}>
            Categories
          </Link>
          <Link href="/how-it-works" className={overlay ? "text-white/85 hover:text-white" : "text-slate hover:text-navy"}>
            How it works
          </Link>
          <Link href="/become-a-creative" className={overlay ? "text-white/85 hover:text-white" : "text-slate hover:text-navy"}>
            Become a Creative
          </Link>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              {user.roles.includes("admin") ? (
                <Link href="/admin" className="text-[14px] text-current/80">
                  Admin
                </Link>
              ) : null}
              {user.roles.includes("creative") ? (
                <Link href="/create" className="text-[14px] text-current/80">
                  Studio
                </Link>
              ) : (
                <Link href="/studio" className="text-[14px] text-current/80">
                  Studio
                </Link>
              )}
              <form action={logoutAction}>
                <button className="inline-flex min-h-11 items-center text-[14px] text-current/80" type="submit">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-[14px]">
                Log in
              </Link>
              <Button href="/signup" variant={overlay ? "inverse" : "primary"} className="min-h-10 px-5">
                Sign up
              </Button>
            </>
          )}
        </div>
        <MobileNav user={user} overlay={overlay} />
      </Container>
    </header>
  );
}
