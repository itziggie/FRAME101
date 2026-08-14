import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { bookingsForCustomer, getCreativeById } from "@/lib/db/queries";
import { EmptyState } from "@/components/ui/empty";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Bookings" };

export default async function BookingsPage() {
  const user = await readSession();
  if (!user) return null;
  const bookings = bookingsForCustomer(user.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Bookings</h1>
      {bookings.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No bookings yet"
            body="Find a photographer or videographer and send a request. Payment is not collected on Frame."
            action={{ href: "/search", label: "Find a Creative" }}
          />
        </div>
      ) : (
        <div className="mt-8 divide-y divide-silver border border-silver bg-white">
          {bookings.map((booking) => {
            const creative = getCreativeById(booking.creativeId);
            return (
              <Link
                key={booking.id}
                href={`/studio/bookings/${booking.id}`}
                className="flex min-h-16 flex-col gap-2 p-5 hover:bg-ice sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-navy">{creative?.displayName}</p>
                  <p className="mt-1 text-[14px] text-slate">
                    {booking.packageNameSnapshot} · {booking.scheduledDate}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <StatusBadge status={booking.status} />
                  <p className="tabular text-[14px] text-navy">{formatMoney(booking.packagePriceAmount, booking.currency)}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
