import { CardSkeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/ui/container";

export default function SearchLoading() {
  return (
    <Container className="py-10 md:py-14">
      <div className="h-4 w-28 animate-pulse bg-mist" />
      <div className="mt-3 h-10 w-64 animate-pulse bg-mist" />
      <div className="mt-8 h-40 animate-pulse bg-mist" />
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </Container>
  );
}
