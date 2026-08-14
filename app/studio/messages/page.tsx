import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { conversationsFor } from "@/lib/db/queries";
import { EmptyState } from "@/components/ui/empty";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const user = await readSession();
  if (!user) return null;
  const threads = conversationsFor(user.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Messages</h1>
      {threads.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No conversations yet"
            body="Messages stay with a booking. Request a date, then write from the booking thread."
            action={{ href: "/search", label: "Find a Creative" }}
          />
        </div>
      ) : (
        <div className="mt-8 divide-y divide-silver border border-silver bg-white">
          {threads.map(({ conversation, last, other, creative, unread }) => (
            <Link key={conversation.id} href={`/studio/messages/${conversation.id}`} className="block min-h-16 p-5 hover:bg-ice">
              <div className="flex items-center justify-between gap-3">
                <p className="text-navy">{creative?.displayName ?? other?.fullName}</p>
                {unread ? <span className="text-[12px] text-indigo">Unread</span> : null}
              </div>
              <p className="mt-1 line-clamp-1 text-[14px] text-slate">{last?.body}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
