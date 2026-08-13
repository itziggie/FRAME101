import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { bookingsForCreative, getCreativeByUserId, getUserById } from "@/lib/db/queries";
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
      <div className="mt-8 divide-y divide-silver border border-silver bg-white">
        {bookings.map((booking) => {
          const customer = getUserById(booking.customerId);
          return (
            <Link key={booking.id} href={`/create/requests/${booking.id}`} className="block p-5 hover:bg-ice">
              <p className="text-navy">{customer?.fullName}</p>
              <p className="text-[14px] text-slate">
                {booking.packageNameSnapshot} · {booking.scheduledDate} · {booking.status} · {formatMoney(booking.packagePriceAmount)}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
