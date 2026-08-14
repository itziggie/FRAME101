import { notFound } from "next/navigation";
import { bookingDecisionAction } from "@/lib/actions/marketplace";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { SubmitButton } from "@/components/ui/submit-button";
import { readSession } from "@/lib/auth/session";
import { getBooking, getCreativeById } from "@/lib/db/queries";
import { formatMoney } from "@/lib/utils";

const nextStep: Record<string, string> = {
  requested: "Waiting for the creative to accept or decline. You can message them from this booking.",
  accepted: "Your date is held. Coordinate details in the conversation. Payment is not collected on Frame yet.",
  declined: "This request was declined. You can search for another creative.",
  completed: "The shoot is complete. If you have not already, leave a verified review.",
  cancelled: "This request was cancelled.",
};

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await readSession();
  const booking = getBooking(id);
  if (!user || !booking || booking.customerId !== user.id) notFound();
  const creative = getCreativeById(booking.creativeId);

  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.14em] text-slate">Booking</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-4xl text-navy">{creative?.displayName}</h1>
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
      {booking.declineReason ? (
        <div className="mt-4">
          <Alert tone="error" title="Declined">
            {booking.declineReason}
          </Alert>
        </div>
      ) : null}
      <div className="mt-6">
        <Alert>{nextStep[booking.status]}</Alert>
      </div>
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
            <SubmitButton variant="danger">Cancel request</SubmitButton>
          </form>
        ) : null}
        {booking.status === "completed" ? <Button href="/studio/reviews">Write a review</Button> : null}
      </div>
    </div>
  );
}
