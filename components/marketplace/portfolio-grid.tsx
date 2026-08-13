"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioItem } from "@/lib/types";

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active !== null ? items[active] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <Image src={item.storagePath} alt={item.altText} fill className="object-cover" sizes="33vw" />
          </button>
        ))}
      </div>
      {current ? (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/80 p-6"
          onClick={() => setActive(null)}
        >
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.storagePath} alt={current.altText} fill className="object-contain" />
            <p className="absolute inset-x-0 bottom-0 bg-midnight/70 p-4 text-center text-sm text-white">
              {current.caption}
            </p>
            <button
              type="button"
              className="absolute right-0 top-0 bg-white px-3 py-2 text-sm text-navy"
              onClick={() => setActive(null)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
