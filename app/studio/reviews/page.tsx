import { submitReviewAction } from "@/lib/actions/marketplace";
import { EmptyState } from "@/components/ui/empty";
import { Field, Select, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { readSession } from "@/lib/auth/session";
import { bookingsForCustomer, getCreativeById, reviewForBooking } from "@/lib/db/queries";

export const metadata = { title: "Reviews" };

export default async function ReviewsPage() {
  const user = await readSession();
  if (!user) return null;
  const completed = bookingsForCustomer(user.id).filter((b) => b.status === "completed");

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Reviews</h1>
      {completed.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No completed bookings yet"
            body="Verified reviews can be written after a creative marks a booking complete."
            action={{ href: "/studio/bookings", label: "View bookings" }}
          />
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {completed.map((booking) => {
            const existing = reviewForBooking(booking.id);
            const creative = getCreativeById(booking.creativeId);
            return (
              <div key={booking.id} className="border border-silver bg-white p-6">
                <p className="text-navy">{creative?.displayName}</p>
                <p className="text-[14px] text-slate">{booking.scheduledDate}</p>
                {existing ? (
                  <p className="mt-4 text-slate">{existing.body}</p>
                ) : (
                  <form action={submitReviewAction} className="mt-4 grid gap-3 md:grid-cols-3">
                    <input type="hidden" name="bookingId" value={booking.id} />
                    {["overall", "quality", "communication", "professionalism", "value", "punctuality"].map((name) => (
                      <Field key={name} label={name}>
                        <Select name={name} defaultValue="5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </Select>
                      </Field>
                    ))}
                    <Field label="Review" className="md:col-span-3">
                      <Textarea name="body" required minLength={40} placeholder="At least 40 characters. What should the next person know?" />
                    </Field>
                    <SubmitButton>Publish review</SubmitButton>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
