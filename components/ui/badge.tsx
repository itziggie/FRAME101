import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "mist",
  className,
}: {
  children: React.ReactNode;
  tone?: "mist" | "navy" | "success" | "soft";
  className?: string;
}) {
  const tones = {
    mist: "bg-ice text-slate border-silver",
    navy: "bg-navy/5 text-navy border-silver",
    success: "bg-success/10 text-success border-success/20",
    soft: "bg-transparent text-soft border-white/20",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[12px] tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}

export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-[13px] text-success", className)}>
      <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
      Verified
    </span>
  );
}
