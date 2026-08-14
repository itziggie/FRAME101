"use client";

import { useActionState } from "react";
import { updateSettingsAction, type AuthState } from "@/lib/auth/actions";
import { Alert } from "@/components/ui/alert";
import { Field, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";

const initial: AuthState = {};

export function SettingsForm({ fullName, email }: { fullName: string; email: string }) {
  const [state, action] = useActionState(updateSettingsAction, initial);
  const saved = Boolean(state.ok);

  return (
    <form action={action} className="mt-8 max-w-md space-y-4">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      {saved ? <Alert tone="success">Your details were saved.</Alert> : null}
      <Field label="Name" error={state.fieldErrors?.fullName}>
        <Input name="fullName" defaultValue={fullName} autoComplete="name" required />
      </Field>
      <Field label="Email" error={state.fieldErrors?.email}>
        <Input name="email" type="email" defaultValue={email} autoComplete="email" required />
      </Field>
      <SubmitButton>Save</SubmitButton>
    </form>
  );
}
