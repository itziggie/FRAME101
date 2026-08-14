"use client";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Section>
      <Container narrow>
        <h1 className="font-display text-4xl text-navy">This page could not be loaded</h1>
        <p className="mt-4 text-slate">
          {error.message && !error.message.includes("server")
            ? error.message
            : "Frame hit an unexpected problem. Try again, or return to search."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button href="/search" variant="secondary">
            Find a Creative
          </Button>
        </div>
      </Container>
    </Section>
  );
}
