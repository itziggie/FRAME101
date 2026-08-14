"use client";

import { useActionState } from "react";
import { loginAction, signupAction, type AuthState } from "@/lib/auth/actions";
import { Alert } from "@/components/ui/alert";
import { Field, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";

const initial: AuthState = {};

const demoAccounts = [
  { email: "amelia@frame.test", label: "Customer" },
  { email: "sofia@frame.test", label: "Creative" },
  { email: "admin@frame.test", label: "Admin" },
  { email: "newcreative@frame.test", label: "Pending" },
];

export function LoginForm({ next, showDemo }: { next?: string; showDemo: boolean }) {
  const [state, action] = useActionState(loginAction, initial);

  return (
    <form action={action} className="mt-8 space-y-4">
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <Field label="Email" name="email" error={state.fieldErrors?.email}>
        <Input id="email" name="email" type="email" autoComplete="email" required inputMode="email" />
      </Field>
      <Field label="Password" name="password" error={state.fieldErrors?.password}>
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </Field>
      <SubmitButton className="w-full">Log in</SubmitButton>
      {showDemo ? (
        <div className="border border-silver bg-ice p-4">
          <p className="text-[13px] text-slate">Local demo accounts. Password is not shown here — use the project README.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {demoAccounts.map((account) => (
              <button
                key={account.email}
                type="button"
                className="min-h-11 border border-silver bg-white px-2 text-[13px] text-navy"
                onClick={(event) => {
                  const form = (event.target as HTMLButtonElement).form;
                  if (!form) return;
                  const email = form.elements.namedItem("email") as HTMLInputElement;
                  email.value = account.email;
                  email.focus();
                }}
              >
                {account.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </form>
  );
}

export function SignupForm({ intent }: { intent?: string }) {
  const [state, action] = useActionState(signupAction, initial);
  return (
    <form action={action} className="mt-8 space-y-4">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <Field label="Full name">
        <Input name="fullName" autoComplete="name" required />
      </Field>
      <Field label="Email">
        <Input name="email" type="email" autoComplete="email" required />
      </Field>
      <Field label="Password">
        <Input name="password" type="password" autoComplete="new-password" minLength={8} required />
      </Field>
      <Field label="I am here to">
        <Select name="intent" defaultValue={intent === "creative" ? "creative" : "customer"}>
          <option value="customer">Hire a creative</option>
          <option value="creative">Offer my services</option>
          <option value="both">Both</option>
        </Select>
      </Field>
      <SubmitButton className="w-full">Create account</SubmitButton>
    </form>
  );
}
