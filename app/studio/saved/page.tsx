import { CreativeCard } from "@/components/marketplace/creative-card";
import { EmptyState } from "@/components/ui/empty";
import { readSession } from "@/lib/auth/session";
import { savedCreatives } from "@/lib/db/queries";

export const metadata = { title: "Saved" };

export default async function SavedPage() {
  const user = await readSession();
  if (!user) return null;
  const saved = savedCreatives(user.id);
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Saved creatives</h1>
      {saved.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="Nothing saved yet" body="Heart a profile while you compare." action={{ href: "/search", label: "Search" }} />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {saved.map((creative) => (
            <CreativeCard key={creative.id} creative={creative} saved signedIn />
          ))}
        </div>
      )}
    </div>
  );
}
