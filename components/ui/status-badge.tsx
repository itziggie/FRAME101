import type { BookingStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const labels: Record<BookingStatus, string> = {
  requested: "Requested",
  accepted: "Accepted",
  declined: "Declined",
  completed: "Completed",
  cancelled: "Cancelled",
};

const tones: Record<BookingStatus, string> = {
  requested: "bg-ice text-navy border-silver",
  accepted: "bg-success/10 text-success border-success/20",
  declined: "bg-danger/10 text-danger border-danger/20",
  completed: "bg-navy text-white border-navy",
  cancelled: "bg-mist text-slate border-silver",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span className={cn("inline-flex min-h-7 items-center border px-2.5 text-[12px] tracking-wide", tones[status])}>
      {labels[status]}
    </span>
  );
}
