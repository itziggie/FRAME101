import { sendMessageAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import type { Message } from "@/lib/types";

export function Thread({
  conversationId,
  messages,
  returnTo,
  userId,
}: {
  conversationId: string;
  messages: Message[];
  returnTo: string;
  userId: string;
}) {
  return (
    <div>
      <div className="space-y-4 border border-silver bg-white p-5">
        {messages.map((message) => (
          <div key={message.id} className={message.kind === "system" ? "text-[13px] text-slate" : message.senderId === userId ? "text-right" : ""}>
            <p className={message.kind === "system" ? "" : "inline-block max-w-[80%] bg-ice px-4 py-2 text-[15px] text-charcoal"}>
              {message.body}
            </p>
          </div>
        ))}
      </div>
      <form action={sendMessageAction} className="mt-4 space-y-3">
        <input type="hidden" name="conversationId" value={conversationId} />
        <input type="hidden" name="returnTo" value={returnTo} />
        <Textarea name="body" required placeholder="Write a message" />
        <Button type="submit">Send</Button>
      </form>
    </div>
  );
}
