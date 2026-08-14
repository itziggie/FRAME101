import Link from "next/link";
import { analyticsSnapshot, getCreativeById, getUserById } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Admin" };

export default function AdminHome() {
  const stats = analyticsSnapshot();
  const state = getState();
  const pending = state.creatives.filter((c) => c.status === "pending_review" || c.status === "draft");
  const recent = [...state.bookings].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Marketplace</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="border border-silver bg-white p-5">
            <p className="font-display text-3xl text-navy">{value}</p>
            <p className="mt-1 text-[13px] capitalize text-slate">{key.replace(/([A-Z])/g, " $1")}</p>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-slate">Needs attention</p>
            <h2 className="mt-1 font-display text-2xl text-navy">Pending verification</h2>
          </div>
          <Link href="/admin/verification" className="inline-flex min-h-11 items-center text-[14px] text-indigo">
            Open queue
          </Link>
        </div>
        <div className="mt-6 space-y-3">
          {pending.length === 0 ? <p className="text-slate">Queue is clear.</p> : null}
          {pending.map((creative) => (
            <div key={creative.id} className="border border-silver bg-white p-5">
              <p className="text-navy">{creative.displayName}</p>
              <p className="mt-1 text-[14px] text-slate">
                {creative.status.replace("_", " ")} · {creative.headline || "No headline yet"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl text-navy">Recent bookings</h2>
          <Link href="/admin/bookings" className="inline-flex min-h-11 items-center text-[14px] text-indigo">
            All bookings
          </Link>
        </div>
        <div className="mt-6 divide-y divide-silver border border-silver bg-white">
          {recent.map((booking) => (
            <div key={booking.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-navy">
                  {getUserById(booking.customerId)?.fullName} → {getCreativeById(booking.creativeId)?.displayName}
                </p>
                <p className="mt-1 text-[13px] text-slate">
                  {booking.packageNameSnapshot} · {booking.scheduledDate} · {formatMoney(booking.packagePriceAmount, booking.currency)}
                </p>
              </div>
              <StatusBadge status={booking.status} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
