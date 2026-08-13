import { getCreativeById, getUserById } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Bookings" };

export default function AdminBookings() {
  const bookings = getState().bookings;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Bookings</h1>
      <div className="mt-8 divide-y divide-silver border border-silver bg-white">
        {bookings.map((booking) => (
          <div key={booking.id} className="p-4">
            <p className="text-navy">
              {getUserById(booking.customerId)?.fullName} → {getCreativeById(booking.creativeId)?.displayName}
            </p>
            <p className="text-[13px] text-slate">
              {booking.packageNameSnapshot} · {booking.scheduledDate} · {booking.status} · {formatMoney(booking.packagePriceAmount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
