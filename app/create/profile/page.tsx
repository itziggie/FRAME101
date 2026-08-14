import { saveProfileAction } from "@/lib/actions/creative";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { readSession } from "@/lib/auth/session";
import { getCategories, getCreativeByUserId, getLocations } from "@/lib/db/queries";

export const metadata = { title: "Profile editor" };

export default async function ProfileEditorPage() {
  const user = await readSession();
  if (!user) return null;
  const creative = getCreativeByUserId(user.id);
  if (!creative) return null;
  const categories = getCategories();
  const locations = getLocations();

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Profile</h1>
      <form action={saveProfileAction} className="mt-8 max-w-2xl space-y-4">
        <Field label="Display name">
          <Input name="displayName" defaultValue={creative.displayName} required />
        </Field>
        <Field label="Headline">
          <Input name="headline" defaultValue={creative.headline} />
        </Field>
        <Field label="About">
          <Textarea name="about" defaultValue={creative.about} />
        </Field>
        <Field label="Profile photo URL">
          <Input name="profilePhotoUrl" defaultValue={creative.profilePhotoUrl} />
        </Field>
        <Field label="Hero image URL">
          <Input name="heroMediaUrl" defaultValue={creative.heroMediaUrl} />
        </Field>
        <Field label="City">
          <select name="primaryLocationId" defaultValue={creative.primaryLocationId} className="min-h-11 w-full border border-silver px-3">
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Years of experience">
          <Input name="yearsExperience" type="number" defaultValue={creative.yearsExperience} />
        </Field>
        <Field label="Travel radius (km)">
          <Input name="travelRadiusKm" type="number" defaultValue={creative.travelRadiusKm} />
        </Field>
        <label className="flex items-center gap-2 text-[14px]">
          <input type="checkbox" name="travels" defaultChecked={creative.travels} /> Travels
        </label>
        <label className="flex items-center gap-2 text-[14px]">
          <input type="checkbox" name="studioAvailable" defaultChecked={creative.studioAvailable} /> Studio
        </label>
        <label className="flex items-center gap-2 text-[14px]">
          <input type="checkbox" name="droneAvailable" defaultChecked={creative.droneAvailable} /> Drone
        </label>
        <fieldset>
          <legend className="mb-2 text-[13px] text-slate">Categories</legend>
          <div className="grid gap-2 md:grid-cols-2">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center gap-2 text-[14px]">
                <input type="checkbox" name="categoryIds" value={category.id} defaultChecked={creative.categoryIds.includes(category.id)} />
                {category.name}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Equipment (comma separated)">
          <Input name="equipment" defaultValue={creative.equipment.join(", ")} />
        </Field>
        <Field label="Travel note">
          <Textarea name="travelNote" defaultValue={creative.travelNote} />
        </Field>
        <Field label="Delivery note">
          <Textarea name="deliveryNote" defaultValue={creative.deliveryNote} />
        </Field>
        <SubmitButton>Save profile</SubmitButton>
      </form>
    </div>
  );
}
