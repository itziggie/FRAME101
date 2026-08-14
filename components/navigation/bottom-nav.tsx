"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, Inbox, MessageCircle, Search, Shield, UserRound } from "lucide-react";
import type { SessionUser } from "@/lib/types";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string; icon: typeof Home; exact?: boolean };

function itemsFor(user: SessionUser | null, context: "public" | "customer" | "creative" | "admin"): Item[] {
  if (context === "admin") {
    return [
      { href: "/admin", label: "Home", icon: Home, exact: true },
      { href: "/admin/verification", label: "Review", icon: Shield },
      { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
      { href: "/admin/users", label: "Users", icon: UserRound },
    ];
  }
  if (context === "creative") {
    return [
      { href: "/create", label: "Home", icon: Home, exact: true },
      { href: "/create/requests", label: "Requests", icon: Inbox },
      { href: "/create/messages", label: "Messages", icon: MessageCircle },
      { href: "/create/availability", label: "Calendar", icon: CalendarDays },
      { href: "/create/profile", label: "Profile", icon: UserRound },
    ];
  }
  if (context === "customer") {
    return [
      { href: "/", label: "Home", icon: Home, exact: true },
      { href: "/search", label: "Explore", icon: Search },
      { href: "/studio/bookings", label: "Bookings", icon: CalendarDays },
      { href: "/studio/messages", label: "Messages", icon: MessageCircle },
      { href: "/studio", label: "Profile", icon: UserRound, exact: true },
    ];
  }
  return [
    { href: "/", label: "Home", icon: Home, exact: true },
    { href: "/search", label: "Explore", icon: Search },
    { href: "/categories", label: "Browse", icon: Inbox },
    { href: user ? (user.roles.includes("creative") ? "/create" : "/studio") : "/login", label: user ? "Studio" : "Log in", icon: UserRound },
  ];
}

function isActive(pathname: string, item: Item) {
  if (item.exact || item.href === "/") return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function BottomNav({
  user,
  context,
}: {
  user: SessionUser | null;
  context: "public" | "customer" | "creative" | "admin";
}) {
  const pathname = usePathname();
  const items = itemsFor(user, context);

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-silver bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((item) => {
          const active = isActive(pathname, item);
          const Icon = item.icon;
          return (
            <li key={item.href + item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] tracking-wide",
                  active ? "text-navy" : "text-slate",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
