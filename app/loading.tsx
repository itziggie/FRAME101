import { CardSkeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="py-16">
      <div className="h-8 w-48 animate-pulse bg-mist" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </Container>
  );
}
