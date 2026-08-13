import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="border border-silver bg-ice px-8 py-16 text-center">
      <h2 className="font-display text-2xl text-navy">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-slate">{body}</p>
      {action ? (
        <div className="mt-8">
          <Button href={action.href}>{action.label}</Button>
        </div>
      ) : null}
    </div>
  );
}
