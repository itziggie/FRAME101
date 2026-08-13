import { saveTaxonomyAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { getLocations } from "@/lib/db/queries";

export const metadata = { title: "Locations" };

export default function AdminLocations() {
  const locations = getLocations();
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Locations</h1>
      <ul className="mt-6 space-y-2 text-slate">
        {locations.map((l) => (
          <li key={l.id}>{l.name}</li>
        ))}
      </ul>
      <form action={saveTaxonomyAction} className="mt-8 max-w-sm space-y-3">
        <input type="hidden" name="kind" value="location" />
        <Field label="New city">
          <Input name="name" required />
        </Field>
        <Button type="submit">Add</Button>
      </form>
    </div>
  );
}
