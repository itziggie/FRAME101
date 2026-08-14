export function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-mist ${className ?? "h-4 w-full"}`} />;
}

export function CardSkeleton() {
  return (
    <div className="border border-silver bg-white">
      <Skeleton className="aspect-[4/5] w-full" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}
