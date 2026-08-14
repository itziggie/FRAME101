import { redirect } from "next/navigation";
import { StudioShell } from "@/components/studio/studio-shell";
import { readSession } from "@/lib/auth/session";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/verification", label: "Verification" },
  { href: "/admin/creatives", label: "Creatives" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/locations", label: "Locations" },
  { href: "/admin/analytics", label: "Analytics" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await readSession();
  if (!user?.roles.includes("admin")) redirect("/");
  return (
    <StudioShell user={user} title="Admin" nav={nav} context="admin">
      {children}
    </StudioShell>
  );
}
