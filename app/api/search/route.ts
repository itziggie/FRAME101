import { NextResponse } from "next/server";
import { searchCreatives } from "@/lib/db/queries";
import { parseSearchParams } from "@/lib/search-params";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = parseSearchParams(Object.fromEntries(url.searchParams.entries()));
  const results = await searchCreatives(query);
  return NextResponse.json({ results, count: results.length });
}
