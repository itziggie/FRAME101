import { saveTaxonomyAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { getCategories } from "@/lib/db/queries";

export const metadata = { title: "Categories" };

export default function AdminCategories() {
  const categories = getCategories();
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Categories</h1>
      <ul className="mt-6 space-y-2 text-slate">
        {categories.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
      <form action={saveTaxonomyAction} className="mt-8 max-w-sm space-y-3">
        <input type="hidden" name="kind" value="category" />
        <Field label="New category">
          <Input name="name" required />
        </Field>
        <Button type="submit">Add</Button>
      </form>
    </div>
  );
}
