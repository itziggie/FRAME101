import { decideCreativeAction } from "@/lib/actions/admin";
import { EmptyState } from "@/components/ui/empty";
import { Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Verification" };

export default function VerificationPage() {
  const pending = getState().creatives.filter((c) => c.status === "pending_review" || c.status === "draft");
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Verification</h1>
      <div className="mt-8 space-y-4">
        {pending.length === 0 ? (
          <EmptyState title="Queue is clear" body="New creative applications will appear here for review." />
        ) : null}
        {pending.map((creative) => (
          <div key={creative.id} className="border border-silver bg-white p-5">
            <p className="text-navy">{creative.displayName}</p>
            <p className="text-[14px] text-slate">
              {creative.status.replaceAll("_", " ")} · {creative.headline || "No headline"}
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <form action={decideCreativeAction}>
                <input type="hidden" name="creativeId" value={creative.id} />
                <input type="hidden" name="decision" value="approve" />
                <SubmitButton>Approve</SubmitButton>
              </form>
              <form action={decideCreativeAction} className="flex flex-col gap-2 sm:flex-row">
                <input type="hidden" name="creativeId" value={creative.id} />
                <input type="hidden" name="decision" value="changes" />
                <Input name="note" placeholder="Request changes" />
                <SubmitButton variant="secondary">Request changes</SubmitButton>
              </form>
              <form action={decideCreativeAction}>
                <input type="hidden" name="creativeId" value={creative.id} />
                <input type="hidden" name="decision" value="reject" />
                <SubmitButton variant="danger">Reject</SubmitButton>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
