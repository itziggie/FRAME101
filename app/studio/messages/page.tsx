import Link from "next/link";
import { readSession } from "@/lib/auth/session";
import { conversationsFor } from "@/lib/db/queries";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const user = await readSession();
  if (!user) return null;
  const threads = conversationsFor(user.id);

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Messages</h1>
      <div className="mt-8 divide-y divide-silver border border-silver bg-white">
        {threads.length === 0 ? <p className="p-6 text-slate">No conversations yet.</p> : null}
        {threads.map(({ conversation, last, other, creative, unread }) => (
          <Link key={conversation.id} href={`/studio/messages/${conversation.id}`} className="block p-5 hover:bg-ice">
            <div className="flex items-center justify-between">
              <p className="text-navy">{creative?.displayName ?? other?.fullName}</p>
              {unread ? <span className="text-[12px] text-indigo">Unread</span> : null}
            </div>
            <p className="mt-1 line-clamp-1 text-[14px] text-slate">{last?.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
