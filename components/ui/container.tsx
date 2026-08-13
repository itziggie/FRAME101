import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  narrow,
}: {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div className={cn("mx-auto w-full px-5 md:px-10", narrow ? "max-w-3xl" : "max-w-page", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  tone = "white",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "white" | "ice" | "navy" | "midnight";
}) {
  const tones = {
    white: "bg-white",
    ice: "bg-ice",
    navy: "bg-navy text-white",
    midnight: "bg-midnight text-white",
  };
  return <section className={cn("py-16 md:py-24", tones[tone], className)}>{children}</section>;
}
