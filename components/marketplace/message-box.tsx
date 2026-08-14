import { startMessageAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";

export function MessageBox({ slug, signedIn }: { slug: string; signedIn: boolean }) {
  if (!signedIn) {
    return (
      <Button href={`/login?next=/creatives/${slug}`} variant="secondary" className="mt-3 w-full min-h-12">
        Message
      </Button>
    );
  }

  return (
    <details className="mt-3">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-center border border-silver text-[15px] text-navy">
        Message
      </summary>
      <form action={startMessageAction} className="mt-3 space-y-3">
        <input type="hidden" name="slug" value={slug} />
        <label className="sr-only" htmlFor={`note-${slug}`}>
          Message
        </label>
        <textarea
          id={`note-${slug}`}
          name="body"
          required
          className="min-h-24 w-full border border-silver p-3 text-[14px]"
          placeholder="A short, specific note."
        />
        <SubmitButton variant="secondary" className="w-full">
          Send
        </SubmitButton>
      </form>
    </details>
  );
}
