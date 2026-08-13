import { notFound } from "next/navigation";
import { bookingDecisionAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { readSession } from "@/lib/auth/session";
import { getBooking, getCreativeByUserId, getUserById } from "@/lib/db/queries";
import { formatMoney } from "@/lib/utils";

export default async function RequestDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await readSession();
  const creative = user ? getCreativeByUserId(user.id) : null;
  const booking = getBooking(id);
  if (!user || !creative || !booking || booking.creativeId !== creative.id) notFound();
  const customer = getUserById(booking.customerId);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">{customer?.fullName}</h1>
      <p className="mt-2 text-slate">
        {booking.packageNameSnapshot} · {booking.scheduledDate} {booking.startTime} · {booking.status}
      </p>
      <p className="mt-4 tabular text-xl">{formatMoney(booking.packagePriceAmount)}</p>
      <p className="mt-4 text-slate">{booking.venueName}</p>
      <p className="mt-2 text-slate">{booking.requirements}</p>
      {booking.status === "requested" ? (
        <div className="mt-8 flex flex-wrap gap-4">
          <form action={bookingDecisionAction}>
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="action" value="accept" />
            <Button type="submit">Accept</Button>
          </form>
          <form action={bookingDecisionAction} className="flex items-end gap-2">
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="action" value="decline" />
            <Field label="Decline reason">
              <Input name="reason" required />
            </Field>
            <Button type="submit" variant="danger">
              Decline
            </Button>
          </form>
        </div>
      ) : null}
      {booking.status === "accepted" ? (
        <form action={bookingDecisionAction} className="mt-8">
          <input type="hidden" name="bookingId" value={booking.id} />
          <input type="hidden" name="action" value="complete" />
          <Button type="submit">Mark complete</Button>
        </form>
      ) : null}
      {booking.conversationId ? (
        <div className="mt-6">
          <Button href={`/create/messages/${booking.conversationId}`} variant="secondary">
            Message
          </Button>
        </div>
      ) : null}
    </div>
  );
}
