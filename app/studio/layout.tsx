import { redirect } from "next/navigation";
import { StudioShell } from "@/components/studio/studio-shell";
import { readSession } from "@/lib/auth/session";

export const metadata = { title: "Studio", robots: { index: false, follow: false } };

const nav = [
  { href: "/studio", label: "Overview" },
  { href: "/studio/bookings", label: "Bookings" },
  { href: "/studio/saved", label: "Saved" },
  { href: "/studio/messages", label: "Messages" },
  { href: "/studio/reviews", label: "Reviews" },
  { href: "/studio/settings", label: "Settings" },
];

export default async function StudioLayout({ children }: { children: React.ReactNode }) {
  const user = await readSession();
  if (!user) redirect("/login?next=/studio");
  return (
    <StudioShell user={user} title="Customer studio" nav={nav} context="customer">
      {children}
    </StudioShell>
  );
}
