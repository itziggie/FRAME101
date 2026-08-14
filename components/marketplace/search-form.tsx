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
          ? "grid gap-3 bg-white p-4 text-charcoal md:grid-cols-5 md:gap-4 md:p-6"
          : "grid gap-3 border border-silver bg-white p-4 md:grid-cols-5 md:gap-4"
      }
    >
      <Field label="What do you need?">
        <Select name="type" defaultValue={defaults?.type ?? "both"} aria-label="Type of work">
          <option value="both">Photography & videography</option>
          <option value="photography">Photography</option>
          <option value="videography">Videography</option>
        </Select>
      </Field>
      <Field label="Location">
        <Select name="location" defaultValue={defaults?.location ?? ""} aria-label="Location">
          <option value="">Anywhere in Egypt</option>
          {locations.map((location) => (
            <option key={location.id} value={location.slug}>
              {location.name}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Date">
        <Input type="date" name="date" defaultValue={defaults?.date} aria-label="Preferred date" />
      </Field>
      <Field label="Category">
        <Select name="category" defaultValue={defaults?.category ?? ""} aria-label="Category">
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex items-end">
        <Button type="submit" className="w-full min-h-12">
          Search
        </Button>
      </div>
    </form>
  );
}
