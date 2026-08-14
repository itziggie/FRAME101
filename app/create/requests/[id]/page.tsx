import { notFound } from "next/navigation";
import { bookingDecisionAction } from "@/lib/actions/marketplace";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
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
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-4xl text-navy">{customer?.fullName}</h1>
        <StatusBadge status={booking.status} />
      </div>
      <dl className="mt-6 grid gap-4 text-[15px] sm:grid-cols-2">
        <div>
          <dt className="text-[13px] text-slate">Package</dt>
          <dd className="mt-1 text-navy">{booking.packageNameSnapshot}</dd>
        </div>
        <div>
          <dt className="text-[13px] text-slate">Date</dt>
          <dd className="mt-1 text-navy">
            {booking.scheduledDate} · {booking.startTime}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] text-slate">Location</dt>
          <dd className="mt-1 text-navy">{booking.venueName}</dd>
        </div>
        <div>
          <dt className="text-[13px] text-slate">Price</dt>
          <dd className="mt-1 tabular text-navy">{formatMoney(booking.packagePriceAmount, booking.currency)}</dd>
        </div>
      </dl>
      {booking.requirements ? <p className="mt-4 text-slate">{booking.requirements}</p> : null}
      <div className="mt-6">
        <Alert>
          This is a booking request, not a payment. Accepting holds the date on Frame. Money is not collected.
        </Alert>
      </div>
      {booking.status === "requested" ? (
        <div className="mt-8 flex flex-col gap-4">
          <form action={bookingDecisionAction}>
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="action" value="accept" />
            <SubmitButton>Accept request</SubmitButton>
          </form>
          <form action={bookingDecisionAction} className="space-y-3">
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="action" value="decline" />
            <Field label="Decline reason">
              <Input name="reason" required placeholder="A short reason the customer will see" />
            </Field>
            <SubmitButton variant="danger">Decline</SubmitButton>
          </form>
        </div>
      ) : null}
      {booking.status === "accepted" ? (
        <form action={bookingDecisionAction} className="mt-8">
          <input type="hidden" name="bookingId" value={booking.id} />
          <input type="hidden" name="action" value="complete" />
          <SubmitButton>Mark complete</SubmitButton>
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
