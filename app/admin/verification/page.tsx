import { decideCreativeAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Verification" };

export default function VerificationPage() {
  const pending = getState().creatives.filter((c) => c.status === "pending_review" || c.status === "draft");
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Verification</h1>
      <div className="mt-8 space-y-4">
        {pending.length === 0 ? <p className="text-slate">Queue is clear.</p> : null}
        {pending.map((creative) => (
          <div key={creative.id} className="border border-silver bg-white p-5">
            <p className="text-navy">{creative.displayName}</p>
            <p className="text-[14px] text-slate">
              {creative.status} · {creative.headline || "No headline"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <form action={decideCreativeAction}>
                <input type="hidden" name="creativeId" value={creative.id} />
                <input type="hidden" name="decision" value="approve" />
                <Button type="submit">Approve</Button>
              </form>
              <form action={decideCreativeAction} className="flex gap-2">
                <input type="hidden" name="creativeId" value={creative.id} />
                <input type="hidden" name="decision" value="changes" />
                <Input name="note" placeholder="Request changes" />
                <Button type="submit" variant="secondary">
                  Request changes
                </Button>
              </form>
              <form action={decideCreativeAction}>
                <input type="hidden" name="creativeId" value={creative.id} />
                <input type="hidden" name="decision" value="reject" />
                <Button type="submit" variant="danger">
                  Reject
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
