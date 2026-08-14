"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { logoutAction } from "@/lib/auth/actions";
import type { SessionUser } from "@/lib/types";

export function MobileNav({ user, overlay }: { user: SessionUser | null; overlay: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`grid h-11 w-11 place-items-center ${overlay && !open ? "text-white" : "text-navy"}`}
      >
        {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
      </button>
      {open ? (
        <div className="absolute inset-x-0 top-16 z-40 border-b border-silver bg-white px-5 py-6 text-charcoal shadow-hairline">
          <div className="flex flex-col text-[15px]">
            <Link href="/search" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
              Find a Creative
            </Link>
            <Link href="/categories" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
              Categories
            </Link>
            <Link href="/how-it-works" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
              How it works
            </Link>
            <Link href="/become-a-creative" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
              Become a Creative
            </Link>
            {user ? (
              <>
                {user.roles.includes("admin") ? (
                  <Link href="/admin" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
                    Admin
                  </Link>
                ) : null}
                <Link
                  href={user.roles.includes("creative") ? "/create" : "/studio"}
                  className="flex min-h-11 items-center"
                  onClick={() => setOpen(false)}
                >
                  Studio
                </Link>
                <form action={logoutAction}>
                  <button type="submit" className="flex min-h-11 items-center">
                    Log out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
                  Log in
                </Link>
                <Link href="/signup" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
