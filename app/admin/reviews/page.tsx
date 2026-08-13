import { hideReviewAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Review moderation" };

export default function AdminReviews() {
  const reviews = getState().reviews;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Reviews</h1>
      <div className="mt-8 space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="border border-silver bg-white p-5">
            <p className="text-[13px] text-slate">{review.status}</p>
            <p className="mt-2 text-slate">{review.body}</p>
            <form action={hideReviewAction} className="mt-3">
              <input type="hidden" name="reviewId" value={review.id} />
              <Button type="submit" variant="secondary">
                {review.status === "hidden" ? "Restore" : "Hide"}
              </Button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
