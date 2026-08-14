import { redirect } from "next/navigation";
import { StudioShell } from "@/components/studio/studio-shell";
import { readSession } from "@/lib/auth/session";

export const metadata = { title: "Creative studio", robots: { index: false, follow: false } };

const nav = [
  { href: "/create", label: "Overview" },
  { href: "/create/requests", label: "Requests" },
  { href: "/create/messages", label: "Messages" },
  { href: "/create/profile", label: "Profile" },
  { href: "/create/portfolio", label: "Portfolio" },
  { href: "/create/packages", label: "Packages" },
  { href: "/create/availability", label: "Availability" },
  { href: "/create/reviews", label: "Reviews" },
  { href: "/create/settings", label: "Settings" },
];

export default async function CreateLayout({ children }: { children: React.ReactNode }) {
  const user = await readSession();
  if (!user) redirect("/login?next=/create");
  return (
    <StudioShell user={user} title="Creative studio" nav={nav} context="creative">
      {children}
    </StudioShell>
  );
}
