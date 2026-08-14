"use client";

import { useActionState } from "react";
import { requestBookingAction, type FormState } from "@/lib/actions/marketplace";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import type { Package } from "@/lib/types";
import { formatMoney } from "@/lib/utils";

const initial: FormState = {};

export function BookingForm({
  slug,
  packages,
  signedIn,
}: {
  slug: string;
  packages: Package[];
  signedIn: boolean;
}) {
  const [state, action] = useActionState(requestBookingAction, initial);

  if (!signedIn) {
    return (
      <div className="mt-6">
        <Button href={`/login?next=/creatives/${slug}`} className="w-full min-h-12">
          Request a booking
        </Button>
        <p className="mt-3 text-[13px] text-slate">Log in to send a request. Payments are not collected.</p>
      </div>
    );
  }

  return (
    <form action={action} className="mt-6 space-y-4" id="booking-form">
      <input type="hidden" name="slug" value={slug} />
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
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
        <Input name="venueName" required placeholder="Venue or neighbourhood" autoComplete="street-address" />
      </Field>
      <Field label="Address (optional)">
        <Input name="venueAddress" autoComplete="address-line1" />
      </Field>
      <Field label="Additional requirements">
        <Textarea name="requirements" placeholder="The brief, in a few sentences." />
      </Field>
      <p className="text-[13px] leading-relaxed text-slate">
        This sends a request. The creative accepts or declines. Frame does not collect payment.
      </p>
      <SubmitButton className="w-full min-h-12">Request a booking</SubmitButton>
    </form>
  );
}
