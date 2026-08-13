import { startMessageAction } from "@/lib/actions/marketplace";
import { Button } from "@/components/ui/button";

export function MessageBox({ slug, signedIn }: { slug: string; signedIn: boolean }) {
  if (!signedIn) {
    return (
      <Button href={`/login?next=/creatives/${slug}`} variant="secondary" className="mt-3 w-full">
        Message
      </Button>
    );
  }

  return (
    <details className="mt-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center border border-silver text-[15px] text-navy">
        Message
      </summary>
      <form action={startMessageAction} className="mt-3 space-y-3">
        <input type="hidden" name="slug" value={slug} />
        <textarea
          name="body"
          required
          className="min-h-24 w-full border border-silver p-3 text-[14px]"
          placeholder="A short, specific note."
        />
        <Button type="submit" variant="secondary" className="w-full">
          Send
        </Button>
      </form>
    </details>
  );
}
