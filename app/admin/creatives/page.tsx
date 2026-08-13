import { featureCreativeAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Creatives" };

export default function AdminCreatives() {
  const creatives = getState().creatives;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Creatives</h1>
      <div className="mt-8 divide-y divide-silver border border-silver bg-white">
        {creatives.map((creative) => (
          <div key={creative.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-navy">{creative.displayName}</p>
              <p className="text-[13px] text-slate">
                {creative.status} {creative.featuredUntil ? "· featured" : ""}
              </p>
            </div>
            <form action={featureCreativeAction}>
              <input type="hidden" name="creativeId" value={creative.id} />
              <Button type="submit" variant="secondary">
                {creative.featuredUntil ? "Unfeature" : "Feature"}
              </Button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
