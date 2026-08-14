import { submitForReviewAction } from "@/lib/actions/creative";
import { Button } from "@/components/ui/button";
import { readSession } from "@/lib/auth/session";
import { bookingsForCreative, getCreativeByUserId } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Creative studio" };

export default async function CreateHome() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return <p>No creative profile.</p>;
  const state = getState();
  const items = state.items.filter((i) => i.creativeId === creative.id).length;
  const packages = state.packages.filter((p) => p.creativeId === creative.id).length;
  const requests = bookingsForCreative(creative.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">{creative.displayName}</h1>
      <p className="mt-2 text-slate">Status: {creative.status.replaceAll("_", " ")}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="border border-silver bg-white p-5">
          <p className="font-display text-3xl text-navy">{items}</p>
          <p className="text-[14px] text-slate">Portfolio images</p>
        </div>
        <div className="border border-silver bg-white p-5">
          <p className="font-display text-3xl text-navy">{packages}</p>
          <p className="text-[14px] text-slate">Packages</p>
        </div>
        <div className="border border-silver bg-white p-5">
          <p className="font-display text-3xl text-navy">{requests.filter((r) => r.status === "requested").length}</p>
          <p className="text-[14px] text-slate">Open requests</p>
        </div>
      </div>
      {creative.status === "draft" || creative.status === "rejected" ? (
        <form action={submitForReviewAction} className="mt-8">
          <Button type="submit">Submit for review</Button>
          <p className="mt-3 text-[13px] text-slate">Needs 120 characters of about, 8 images, and one package.</p>
        </form>
      ) : null}
    </div>
  );
}
