import { featureCreativeAction } from "@/lib/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Creatives" };

export default function AdminCreatives() {
  const creatives = getState().creatives;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Creatives</h1>
      <div className="mt-8 space-y-3">
        {creatives.map((creative) => (
          <div key={creative.id} className="flex flex-col gap-3 border border-silver bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-navy">{creative.displayName}</p>
              <p className="text-[13px] text-slate">
                {creative.status.replace("_", " ")} {creative.featuredUntil ? "· featured" : ""}
              </p>
            </div>
            <form action={featureCreativeAction}>
              <input type="hidden" name="creativeId" value={creative.id} />
              <SubmitButton variant="secondary">{creative.featuredUntil ? "Unfeature" : "Feature"}</SubmitButton>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
