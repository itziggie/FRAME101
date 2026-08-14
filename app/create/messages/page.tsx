import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { conversationsFor } from "@/lib/db/queries";
import { EmptyState } from "@/components/ui/empty";

export const metadata = { title: "Messages" };

export default async function CreativeMessages() {
  const user = await readSession();
  if (!user) return null;
  const threads = conversationsFor(user.id);
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Messages</h1>
      {threads.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No conversations yet" body="When a customer writes or requests a booking, the thread will appear here." />
        </div>
      ) : (
        <div className="mt-8 divide-y divide-silver border border-silver bg-white">
          {threads.map(({ conversation, last, other, unread }) => (
            <Link key={conversation.id} href={`/create/messages/${conversation.id}`} className="block min-h-16 p-5 hover:bg-ice">
              <div className="flex justify-between gap-3">
                <p className="text-navy">{other?.fullName}</p>
                {unread ? <span className="text-[12px] text-indigo">Unread</span> : null}
              </div>
              <p className="line-clamp-1 text-[14px] text-slate">{last?.body}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
