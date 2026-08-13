import type { CreativeCard, SearchQuery } from "@/lib/types";

export interface MatchingPort {
  rank(input: { query: SearchQuery; candidates: CreativeCard[] }): Promise<CreativeCard[]>;
}

export class DeterministicMatcher implements MatchingPort {
  async rank({ query, candidates }: { query: SearchQuery; candidates: CreativeCard[] }) {
    const copy = [...candidates];
    const sort = query.sort ?? "recommended";

    copy.sort((a, b) => {
      if (sort === "price_asc") return a.startingPriceAmount - b.startingPriceAmount;
      if (sort === "price_desc") return b.startingPriceAmount - a.startingPriceAmount;
      if (sort === "rating") {
        return b.ratingAvg - a.ratingAvg || b.ratingCount - a.ratingCount;
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (b.ratingAvg !== a.ratingAvg) return b.ratingAvg - a.ratingAvg;
      return b.ratingCount - a.ratingCount;
    });

    return copy;
  }
}

export const matchingPort: MatchingPort = new DeterministicMatcher();
