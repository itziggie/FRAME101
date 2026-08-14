"use client";

import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { toggleFavoriteAction } from "@/lib/actions/marketplace";
import { cn } from "@/lib/utils";

export function SaveButton({
  creativeId,
  saved,
  signedIn,
}: {
  creativeId: string;
  saved?: boolean;
  signedIn?: boolean;
}) {
  const router = useRouter();
  const [on, setOn] = useState(Boolean(saved));
  const [pending, start] = useTransition();

  return (
    <button
      type="button"
      aria-label={on ? "Remove from saved" : "Save creative"}
      disabled={pending}
      onClick={() => {
        if (!signedIn) {
          router.push(`/login?next=/search`);
          return;
        }
        start(async () => {
          const next = await toggleFavoriteAction(creativeId);
          setOn(next);
        });
      }}
      className="grid h-11 w-11 place-items-center bg-white/90 text-navy"
    >
      <Heart className={cn("h-4 w-4", on && "fill-navy")} strokeWidth={1.5} />
    </button>
  );
}
