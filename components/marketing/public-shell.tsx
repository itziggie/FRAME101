import { Footer } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { readSession } from "@/lib/auth/session";

export async function PublicShell({
  children,
  overlayHeader,
}: {
  children: React.ReactNode;
  overlayHeader?: boolean;
}) {
  const user = await readSession();
  return (
    <div className="flex min-h-screen flex-col">
      <Header user={user} variant={overlayHeader ? "overlay" : "solid"} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
