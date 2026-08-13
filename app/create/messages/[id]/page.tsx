import { notFound } from "next/navigation";
import { Thread } from "@/components/studio/thread";
import { readSession } from "@/lib/auth/session";
import { threadFor } from "@/lib/db/queries";

export default async function CreativeThread({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await readSession();
  if (!user) return null;
  const thread = threadFor(id, user.id);
  if (!thread) notFound();
  return (
    <div>
      <h1 className="font-display text-3xl text-navy">Conversation</h1>
      <div className="mt-6">
        <Thread conversationId={id} messages={thread.messages} returnTo={`/create/messages/${id}`} userId={user.id} />
      </div>
    </div>
  );
}
