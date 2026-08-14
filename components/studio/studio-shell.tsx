import Link from "next/link";
import { logoutAction } from "@/lib/auth/actions";
import type { SessionUser } from "@/lib/types";
import { BottomNav } from "@/components/navigation/bottom-nav";

export function StudioShell({
  user,
  title,
  nav,
  context,
  children,
}: {
  user: SessionUser;
  title: string;
  nav: { href: string; label: string }[];
  context: "customer" | "creative" | "admin";
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ice">
      <header className="sticky top-0 z-30 border-b border-silver bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-page items-center justify-between px-5 py-3 md:px-10 md:py-4">
          <div className="flex min-w-0 items-center gap-6">
            <Link href="/" className="font-display text-xl text-navy">
              Frame
            </Link>
            <p className="hidden text-[13px] text-slate md:block">{title}</p>
          </div>
          <div className="flex items-center gap-3 text-[14px] sm:gap-4">
            <span className="hidden truncate text-slate sm:inline">{user.fullName}</span>
            <Link href="/search" className="hidden min-h-11 items-center text-slate md:inline-flex">
              Marketplace
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="inline-flex min-h-11 items-center text-slate">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-page gap-10 px-5 py-8 pb-nav md:grid-cols-[200px_1fr] md:px-10 md:py-12">
        <nav className="hidden flex-col gap-1 text-[14px] md:flex" aria-label="Studio">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-slate hover:text-navy">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
      <BottomNav user={user} context={context} />
    </div>
  );
}
