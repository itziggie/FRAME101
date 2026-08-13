import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import type { Category, Location, SearchQuery } from "@/lib/types";

export function SearchForm({
  categories,
  locations,
  defaults,
  variant = "hero",
}: {
  categories: Category[];
  locations: Location[];
  defaults?: SearchQuery;
  variant?: "hero" | "inline";
}) {
  return (
    <form
      action="/search"
      className={
        variant === "hero"
          ? "grid gap-4 bg-white p-5 text-charcoal md:grid-cols-5 md:p-6"
          : "grid gap-4 border border-silver bg-white p-4 md:grid-cols-5"
      }
    >
      <Field label="What are you looking for?">
        <Select name="type" defaultValue={defaults?.type ?? "both"}>
          <option value="both">Photography & videography</option>
          <option value="photography">Photography</option>
          <option value="videography">Videography</option>
        </Select>
      </Field>
      <Field label="Where?">
        <Select name="location" defaultValue={defaults?.location ?? ""}>
          <option value="">Anywhere</option>
          {locations.map((location) => (
            <option key={location.id} value={location.slug}>
              {location.name}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="When?">
        <Input type="date" name="date" defaultValue={defaults?.date} />
      </Field>
      <Field label="Type of shoot">
        <Select name="category" defaultValue={defaults?.category ?? ""}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex items-end">
        <Button type="submit" className="w-full">
          Search
        </Button>
      </div>
    </form>
  );
}
