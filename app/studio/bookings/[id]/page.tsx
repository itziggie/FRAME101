import { notFound } from "next/navigation";
import { bookingDecisionAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";
import { readSession } from "@/lib/auth/session";
import { getBooking, getCreativeById } from "@/lib/db/queries";
import { formatMoney } from "@/lib/utils";

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await readSession();
  const booking = getBooking(id);
  if (!user || !booking || booking.customerId !== user.id) notFound();
  const creative = getCreativeById(booking.creativeId);

  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.14em] text-slate">Booking</p>
      <h1 className="mt-2 font-display text-4xl text-navy">{creative?.displayName}</h1>
      <p className="mt-2 text-slate">
        {booking.packageNameSnapshot} · {booking.scheduledDate} {booking.startTime} · {booking.status}
      </p>
      <p className="mt-4 tabular text-xl text-navy">{formatMoney(booking.packagePriceAmount)}</p>
      <p className="mt-4 text-slate">{booking.venueName}</p>
      {booking.requirements ? <p className="mt-2 text-slate">{booking.requirements}</p> : null}
      {booking.declineReason ? <p className="mt-4 text-danger">{booking.declineReason}</p> : null}
      <div className="mt-8 flex flex-wrap gap-3">
        {booking.conversationId ? (
          <Button href={`/studio/messages/${booking.conversationId}`} variant="secondary">
            Open conversation
          </Button>
        ) : null}
        {booking.status === "requested" ? (
          <form action={bookingDecisionAction}>
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="action" value="cancel" />
            <Button type="submit" variant="danger">
              Cancel request
            </Button>
          </form>
        ) : null}
        {booking.status === "completed" ? <Button href="/studio/reviews">Write a review</Button> : null}
      </div>
    </div>
  );
}
