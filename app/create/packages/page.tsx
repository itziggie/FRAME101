import { savePackageAction } from "@/lib/actions/creative";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { readSession } from "@/lib/auth/session";
import { getCreativeByUserId } from "@/lib/db/queries";
import { getState } from "@/lib/db/store";
import { formatMoney } from "@/lib/utils";

export const metadata = { title: "Packages" };

export default async function PackagesPage() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return null;
  const packages = getState().packages.filter((p) => p.creativeId === creative.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Packages</h1>
      <div className="mt-8 space-y-4">
        {packages.map((pkg) => (
          <div key={pkg.id} className="border border-silver bg-white p-5">
            <p className="font-display text-2xl text-navy">{pkg.name}</p>
            <p className="tabular text-slate">{formatMoney(pkg.priceAmount)}</p>
          </div>
        ))}
      </div>
      <form action={savePackageAction} className="mt-10 max-w-xl space-y-3 border border-silver bg-white p-6">
        <h2 className="font-display text-2xl text-navy">New package</h2>
        <Field label="Name">
          <Input name="name" required placeholder="Signature" />
        </Field>
        <Field label="Price (whole EGP)">
          <Input name="price" type="number" min={1} step={1} required placeholder="2500" />
        </Field>
        <Field label="Duration (minutes)">
          <Input name="durationMinutes" type="number" defaultValue={180} />
        </Field>
        <Field label="Delivery days">
          <Input name="deliveryDays" type="number" defaultValue={7} />
        </Field>
        <Field label="Inclusions (one per line)">
          <Textarea name="inclusions" />
        </Field>
        <SubmitButton>Save package</SubmitButton>
      </form>
    </div>
  );
}
