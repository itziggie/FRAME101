import { getCreativeById, getUserById } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";
import { EmptyState } from "@/components/ui/empty";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Bookings" };

export default function AdminBookings() {
  const bookings = getState().bookings;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Bookings</h1>
      {bookings.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No bookings" body="Booking requests will appear here as customers send them." />
        </div>
      ) : (
        <div className="mt-8 space-y-3 md:space-y-0 md:divide-y md:divide-silver md:border md:border-silver md:bg-white">
          {bookings.map((booking) => (
            <div key={booking.id} className="border border-silver bg-white p-4 md:border-0">
              <p className="text-navy">
                {getUserById(booking.customerId)?.fullName} → {getCreativeById(booking.creativeId)?.displayName}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-slate">
                <StatusBadge status={booking.status} />
                <span>
                  {booking.packageNameSnapshot} · {booking.scheduledDate} · {formatMoney(booking.packagePriceAmount, booking.currency)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
