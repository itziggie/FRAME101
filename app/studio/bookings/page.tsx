import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { bookingsForCustomer, getCreativeById } from "@/lib/db/queries";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Bookings" };

export default async function BookingsPage() {
  const user = await readSession();
  if (!user) return null;
  const bookings = bookingsForCustomer(user.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Bookings</h1>
      <div className="mt-8 divide-y divide-silver border border-silver bg-white">
        {bookings.length === 0 ? <p className="p-6 text-slate">No bookings yet.</p> : null}
        {bookings.map((booking) => {
          const creative = getCreativeById(booking.creativeId);
          return (
            <Link key={booking.id} href={`/studio/bookings/${booking.id}`} className="flex items-center justify-between gap-4 p-5 hover:bg-ice">
              <div>
                <p className="text-navy">{creative?.displayName}</p>
                <p className="mt-1 text-[14px] text-slate">
                  {booking.packageNameSnapshot} · {booking.scheduledDate} · {booking.status}
                </p>
              </div>
              <p className="tabular text-[14px] text-navy">{formatMoney(booking.packagePriceAmount)}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
