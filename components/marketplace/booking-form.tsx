import { requestBookingAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import type { Package } from "@/lib/types";
import { formatMoney } from "@/lib/utils";

export function BookingForm({
  slug,
  packages,
  signedIn,
}: {
  slug: string;
  packages: Package[];
  signedIn: boolean;
}) {
  if (!signedIn) {
    return (
      <div className="mt-6">
        <Button href={`/login?next=/creatives/${slug}`} className="w-full">
          Request Booking
        </Button>
      </div>
    );
  }

  return (
    <form action={requestBookingAction} className="mt-6 space-y-4">
      <input type="hidden" name="slug" value={slug} />
      <Field label="Package">
        <Select name="packageId" required defaultValue={packages[0]?.id}>
          {packages.map((pkg) => (
            <option key={pkg.id} value={pkg.id}>
              {pkg.name} — {formatMoney(pkg.priceAmount, pkg.currency)}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Date">
        <Input type="date" name="scheduledDate" required />
      </Field>
      <Field label="Start time">
        <Input type="time" name="startTime" required defaultValue="10:00" />
      </Field>
      <Field label="Location">
        <Input name="venueName" required placeholder="Venue or neighbourhood" />
      </Field>
      <Field label="Address (optional)">
        <Input name="venueAddress" />
      </Field>
      <Field label="Additional requirements">
        <Textarea name="requirements" placeholder="The brief, in a few sentences." />
      </Field>
      <Button type="submit" className="w-full">
        Request Booking
      </Button>
    </form>
  );
}
