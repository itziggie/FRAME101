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
    <article className="group flex h-full flex-col border border-silver bg-white">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={creative.coverImageUrl}
          alt={creative.displayName}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
        <div className="absolute right-3 top-3">
          <SaveButton creativeId={creative.id} saved={saved} signedIn={signedIn} />
        </div>
        {creative.featured ? (
          <span className="absolute left-3 top-3 bg-white/95 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-navy">
            Featured
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-mist">
            {creative.profilePhotoUrl ? (
              <Image src={creative.profilePhotoUrl} alt="" fill className="object-cover" />
            ) : null}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-[22px] leading-tight text-navy">{creative.displayName}</h3>
              {creative.verified ? <VerifiedBadge /> : null}
            </div>
            <p className="mt-1 text-[13px] text-slate">
              {creative.locationName} · {creative.specialty}
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 text-[14px]">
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
        <p className="mt-3 line-clamp-2 text-[14px] leading-relaxed text-slate">{creative.about}</p>
        <Link
          href={`/creatives/${creative.slug}`}
          className="mt-5 inline-flex min-h-11 items-center justify-center border border-silver text-[14px] text-navy transition-colors hover:border-navy"
        >
          View Profile
        </Link>
      </div>
    </article>
  );
}
