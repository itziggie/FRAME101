import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { bookingsForCreative, getCreativeByUserId, getUserById } from "@/lib/db/queries";
import { EmptyState } from "@/components/ui/empty";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Requests" };

export default async function RequestsPage() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return null;
  const bookings = bookingsForCreative(creative.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Requests</h1>
      {bookings.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No requests yet"
            body="When a customer requests a date, it will appear here to accept or decline."
          />
        </div>
      ) : (
        <div className="mt-8 divide-y divide-silver border border-silver bg-white">
          {bookings.map((booking) => {
            const customer = getUserById(booking.customerId);
            return (
              <Link
                key={booking.id}
                href={`/create/requests/${booking.id}`}
                className="flex min-h-16 flex-col gap-2 p-5 hover:bg-ice sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-navy">{customer?.fullName}</p>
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
