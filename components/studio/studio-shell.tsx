import Link from "next/link";
import { logoutAction } from "@/lib/auth/actions";
import type { SessionUser } from "@/lib/types";

export function StudioShell({
  user,
  title,
  nav,
  children,
}: {
  user: SessionUser;
  title: string;
  nav: { href: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ice">
      <header className="border-b border-silver bg-white">
        <div className="mx-auto flex max-w-page items-center justify-between px-5 py-4 md:px-10">
          <div className="flex items-center gap-6">
            <Link href="/" className="font-display text-xl text-navy">
              Frame
            </Link>
            <p className="hidden text-[13px] text-slate md:block">{title}</p>
          </div>
          <div className="flex items-center gap-4 text-[14px]">
            <span className="hidden text-slate sm:inline">{user.fullName}</span>
            <Link href="/search" className="text-slate">
              Marketplace
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="text-slate">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-page gap-10 px-5 py-8 md:grid-cols-[200px_1fr] md:px-10 md:py-12">
        <nav className="hidden flex-col gap-2 text-[14px] md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-slate hover:text-navy">
              {item.label}
            </Link>
          ))}
        </nav>
        <div>
          <nav className="mb-6 flex gap-4 overflow-x-auto text-[13px] text-slate md:hidden">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}
