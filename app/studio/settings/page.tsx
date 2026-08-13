import { updateSettingsAction } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { readSession } from "@/lib/auth/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await readSession();
  if (!user) return null;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Settings</h1>
      <form action={updateSettingsAction} className="mt-8 max-w-md space-y-4">
        <Field label="Name">
          <Input name="fullName" defaultValue={user.fullName} required />
        </Field>
        <Field label="Email">
          <Input name="email" type="email" defaultValue={user.email} required />
        </Field>
        <Button type="submit">Save</Button>
      </form>
    </div>
  );
}
