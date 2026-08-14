import { SettingsForm } from "@/components/auth/settings-form";
import { readSession } from "@/lib/auth/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await readSession();
  if (!user) return null;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Settings</h1>
      <p className="mt-2 text-slate">These details appear on bookings and messages.</p>
      <SettingsForm fullName={user.fullName} email={user.email} />
    </div>
  );
}
