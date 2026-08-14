import Image from "next/image";
import Link from "next/link";
import { VerifiedBadge } from "@/components/ui/badge";
import { SaveButton } from "@/components/marketplace/save-button";
import type { CreativeCard as Card } from "@/lib/types";
import { formatMoney } from "@/lib/utils";

export function CreativeCard({
  creative,
  saved,
  signedIn,
}: {
  creative: Card;
  saved?: boolean;
  signedIn?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col bg-white">
      <Link href={`/creatives/${creative.slug}`} className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={creative.coverImageUrl}
          alt={`${creative.displayName} — ${creative.specialty} in ${creative.locationName}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute right-3 top-3">
          <SaveButton creativeId={creative.id} saved={saved} signedIn={signedIn} />
        </div>
        {creative.featured ? (
          <span className="absolute left-3 top-3 bg-white/95 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-navy">
            Featured
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col py-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-[22px] leading-tight text-navy">
            <Link href={`/creatives/${creative.slug}`}>{creative.displayName}</Link>
          </h3>
          {creative.verified ? <VerifiedBadge /> : null}
        </div>
        <p className="mt-1 text-[13px] text-slate">
          {creative.specialty} · {creative.locationName}
        </p>
        <div className="mt-3 flex items-baseline justify-between gap-4 text-[14px]">
          <p className="text-slate">
            {creative.ratingCount > 0 ? (
              <>
                ★ {creative.ratingAvg.toFixed(1)} <span className="text-soft">({creative.ratingCount})</span>
              </>
            ) : (
              "New on Frame"
            )}
          </p>
          <p className="tabular text-navy">From {formatMoney(creative.startingPriceAmount, creative.currency)}</p>
        </div>
      </div>
    </article>
  );
}
