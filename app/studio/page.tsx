import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { bookingsForCustomer, savedCreatives } from "@/lib/db/queries";

export const metadata = { title: "Studio" };

export default async function CustomerHome() {
  const user = await readSession();
  if (!user) return null;
  const bookings = bookingsForCustomer(user.id);
  const saved = savedCreatives(user.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Hello, {user.fullName.split(" ")[0]}</h1>
      <p className="mt-2 text-slate">Your bookings, saved creatives, and conversations.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          [String(bookings.length), "Bookings", "/studio/bookings"],
          [String(saved.length), "Saved", "/studio/saved"],
          [String(bookings.filter((b) => b.status === "requested").length), "Open requests", "/studio/bookings"],
        ].map(([n, label, href]) => (
          <Link key={label} href={href} className="border border-silver bg-white p-6">
            <p className="font-display text-3xl text-navy">{n}</p>
            <p className="mt-1 text-[14px] text-slate">{label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
