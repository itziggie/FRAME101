import Image from "next/image";
import { addPortfolioItemAction } from "@/lib/actions/creative";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { readSession } from "@/lib/auth/session";
import { getCreativeByUserId } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Portfolio" };

export default async function PortfolioPage() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return null;
  const items = getState().items.filter((i) => i.creativeId === creative.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Portfolio</h1>
      <form action={addPortfolioItemAction} className="mt-8 max-w-xl space-y-3">
        <Field label="Image URL">
          <Input name="url" placeholder="https://images.unsplash.com/..." required />
        </Field>
        <Field label="Caption">
          <Input name="caption" />
        </Field>
        <Button type="submit">Add image</Button>
      </form>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="relative aspect-[4/5]">
            <Image src={item.storagePath} alt={item.altText} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
