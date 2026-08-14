import { cn } from "@/lib/utils";

export function Alert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "error" | "success";
  title?: string;
  children: React.ReactNode;
}) {
  const tones = {
    info: "border-silver bg-ice text-slate",
    error: "border-danger/30 bg-danger/5 text-danger",
    success: "border-success/30 bg-success/5 text-success",
  };
  return (
    <div role="alert" className={cn("border px-4 py-3 text-[14px] leading-relaxed", tones[tone])}>
      {title ? <p className="mb-1 font-medium text-navy">{title}</p> : null}
      {children}
    </div>
  );
}
