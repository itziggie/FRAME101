import { cn } from "@/lib/utils";

export function Field({
  label,
  name,
  error,
  children,
  className,
}: {
  label: string;
  name?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-[13px] text-slate">{label}</span>
      {children}
      {error ? (
        <span id={name ? `${name}-error` : undefined} className="mt-1.5 block text-[13px] text-danger">
          {error}
        </span>
      ) : null}
    </label>
  );
}

const control =
  "w-full min-h-11 rounded-control border border-silver bg-white px-3 text-[15px] text-charcoal placeholder:text-soft focus:border-indigo";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, props.className)} {...props} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(control, props.className)} {...props} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(control, "min-h-28 py-3", props.className)} {...props} />;
}
