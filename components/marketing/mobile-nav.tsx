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
        onClick={() => setOpen((v) => !v)}
        className="p-2"
      >
        {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
      </button>
      {open ? (
        <div className="absolute inset-x-0 top-16 border-b border-silver bg-white px-5 py-6 text-charcoal shadow-hairline">
          <div className="flex flex-col gap-4 text-[15px]">
            <Link href="/search" onClick={() => setOpen(false)}>Find a Creative</Link>
            <Link href="/categories" onClick={() => setOpen(false)}>Categories</Link>
            <Link href="/how-it-works" onClick={() => setOpen(false)}>How it works</Link>
            <Link href="/become-a-creative" onClick={() => setOpen(false)}>Become a Creative</Link>
            {user ? (
              <>
                <Link href={user.roles.includes("creative") ? "/create" : "/studio"} onClick={() => setOpen(false)}>
                  Studio
                </Link>
                <form action={logoutAction}>
                  <button type="submit">Log out</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)}>Log in</Link>
                <Link href="/signup" onClick={() => setOpen(false)}>Sign up</Link>
              </>
            )}
          </div>
        </div>
      ) : null}
      {overlay ? null : null}
    </div>
  );
}
