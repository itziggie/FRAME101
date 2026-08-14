"use client";

import { sendMessageAction } from "@/lib/actions/marketplace";
import { SubmitButton } from "@/components/ui/submit-button";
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
    <div className="flex min-h-[70dvh] flex-col md:min-h-[60vh]">
      <div className="flex-1 space-y-3 overflow-y-auto border border-silver bg-white p-4 md:p-5">
        {messages.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-slate">No messages yet. Start with a short, specific note.</p>
        ) : null}
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.kind === "system"
                ? "text-center text-[13px] text-slate"
                : message.senderId === userId
                  ? "text-right"
                  : ""
            }
          >
            <p
              className={
                message.kind === "system"
                  ? ""
                  : `inline-block max-w-[85%] px-4 py-2.5 text-left text-[15px] leading-relaxed ${
                      message.senderId === userId ? "bg-navy text-white" : "bg-ice text-charcoal"
                    }`
              }
            >
              {message.body}
            </p>
          </div>
        ))}
      </div>
      <form
        action={sendMessageAction}
        className="sticky bottom-0 z-10 mt-3 flex gap-2 border border-silver bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <input type="hidden" name="conversationId" value={conversationId} />
        <input type="hidden" name="returnTo" value={returnTo} />
        <label className="sr-only" htmlFor={`message-${conversationId}`}>
          Message
        </label>
        <input
          id={`message-${conversationId}`}
          name="body"
          required
          autoComplete="off"
          placeholder="Write a message"
          className="min-h-11 min-w-0 flex-1 border border-silver px-3 text-[15px] text-charcoal placeholder:text-soft"
        />
        <SubmitButton className="shrink-0 px-5">Send</SubmitButton>
      </form>
    </div>
  );
}
