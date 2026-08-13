import { replyReviewAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import { readSession } from "@/lib/auth/session";
import { getCreativeByUserId } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Reviews received" };

export default async function CreativeReviews() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return null;
  const reviews = getState().reviews.filter((r) => r.creativeId === creative.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Reviews</h1>
      <div className="mt-8 space-y-6">
        {reviews.map((review) => (
          <article key={review.id} className="border border-silver bg-white p-6">
            <p className="text-navy">★ {review.overall}</p>
            <p className="mt-2 text-slate">{review.body}</p>
            {review.creativeReply ? (
              <p className="mt-3 text-[14px] text-slate">Your reply — {review.creativeReply}</p>
            ) : (
              <form action={replyReviewAction} className="mt-4 space-y-3">
                <input type="hidden" name="reviewId" value={review.id} />
                <Textarea name="reply" required />
                <Button type="submit" variant="secondary">
                  Reply
                </Button>
              </form>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
