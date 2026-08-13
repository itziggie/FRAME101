import { addAvailabilityBlockAction } from "@/lib/actions/creative";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { readSession } from "@/lib/auth/session";
import { getCreativeByUserId } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Availability" };

export default async function AvailabilityPage() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return null;
  const blocks = getState().availabilityBlocks.filter((b) => b.creativeId === creative.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Availability</h1>
      <p className="mt-2 text-slate">Weekdays are typically open. Block dates you cannot take.</p>
      <ul className="mt-6 space-y-2 text-[14px] text-slate">
        {blocks.map((block) => (
          <li key={block.id}>
            {block.date} — {block.kind}
          </li>
        ))}
      </ul>
      <form action={addAvailabilityBlockAction} className="mt-8 flex max-w-sm items-end gap-3">
        <Field label="Date" className="flex-1">
          <Input type="date" name="date" required />
        </Field>
        <Button type="submit">Block</Button>
      </form>
    </div>
  );
}
