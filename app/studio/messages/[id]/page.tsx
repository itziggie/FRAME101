import { notFound } from "next/navigation";
import { Thread } from "@/components/studio/thread";
import { readSession } from "@/lib/auth/session";
import { threadFor } from "@/lib/db/queries";

export default async function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await readSession();
  if (!user) return null;
  const thread = threadFor(id, user.id);
  if (!thread) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-navy">Conversation</h1>
      {thread.booking ? (
        <p className="mt-2 text-[14px] text-slate">
          {thread.booking.packageNameSnapshot} · {thread.booking.scheduledDate} · {thread.booking.status}
        </p>
      ) : null}
      <div className="mt-6">
        <Thread conversationId={id} messages={thread.messages} returnTo={`/studio/messages/${id}`} userId={user.id} />
      </div>
    </div>
  );
}
