import { Footer } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { BottomNav } from "@/components/navigation/bottom-nav";
import { readSession } from "@/lib/auth/session";

export async function PublicShell({
  children,
  overlayHeader,
}: {
  children: React.ReactNode;
  overlayHeader?: boolean;
}) {
  const user = await readSession();
  const context = user?.roles.includes("customer") ? "customer" : "public";

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={user} variant={overlayHeader ? "overlay" : "solid"} />
      <main className="flex-1 pb-nav">{children}</main>
      <Footer />
      <BottomNav user={user} context={context} />
    </div>
  );
}
