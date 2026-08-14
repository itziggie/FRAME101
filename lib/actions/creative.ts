"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth/session";
import { getCreativeByUserId } from "@/lib/db/queries";
import { mutate } from "@/lib/db/store";
import { market } from "@/lib/config/market";
import { nowIso, uid } from "@/lib/utils";

async function requireCreative() {
  const session = await readSession();
  if (!session) redirect("/login");
  const creative = getCreativeByUserId(session.id);
  if (!creative) redirect("/become-a-creative");
  return { session, creative };
}

export async function saveProfileAction(formData: FormData): Promise<void> {
  const { creative } = await requireCreative();
  mutate((state) => {
    const row = state.creatives.find((c) => c.id === creative.id);
    if (!row) return;
    row.displayName = String(formData.get("displayName") ?? row.displayName);
    row.headline = String(formData.get("headline") ?? "");
    row.about = String(formData.get("about") ?? "");
    row.profilePhotoUrl = String(formData.get("profilePhotoUrl") ?? row.profilePhotoUrl);
    row.heroMediaUrl = String(formData.get("heroMediaUrl") ?? row.heroMediaUrl);
    row.primaryLocationId = String(formData.get("primaryLocationId") ?? row.primaryLocationId);
    row.yearsExperience = Number(formData.get("yearsExperience") ?? row.yearsExperience);
    row.travelRadiusKm = Number(formData.get("travelRadiusKm") ?? row.travelRadiusKm);
    row.travels = formData.get("travels") === "on";
    row.studioAvailable = formData.get("studioAvailable") === "on";
    row.droneAvailable = formData.get("droneAvailable") === "on";
    row.travelNote = String(formData.get("travelNote") ?? "");
    row.deliveryNote = String(formData.get("deliveryNote") ?? "");
    row.equipment = String(formData.get("equipment") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    row.categoryIds = formData.getAll("categoryIds").map(String);
    row.updatedAt = nowIso();
  });
  revalidatePath("/create/profile");
}

export async function savePackageAction(formData: FormData): Promise<void> {
  const { creative } = await requireCreative();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const priceMajor = Number(formData.get("price") ?? 0);
  if (!name || !priceMajor) return;

  mutate((state) => {
    let service = state.services.find((s) => s.creativeId === creative.id);
    if (!service) {
      service = {
        id: uid("svc"),
        creativeId: creative.id,
        categoryId: creative.categoryIds[0] ?? state.categories[0].id,
        name: "Primary",
        medium: "photography",
        description: "",
        isActive: true,
      };
      state.services.push(service);
    }
    const inclusions = String(formData.get("inclusions") ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      serviceId: service.id,
      creativeId: creative.id,
      name,
      description: String(formData.get("description") ?? ""),
      durationMinutes: Number(formData.get("durationMinutes") ?? 120),
      priceAmount: Math.round(priceMajor * 100),
      currency: market.currency,
      deliveryDays: Number(formData.get("deliveryDays") ?? 7),
      inclusions,
      isActive: true,
    };
    const existing = state.packages.find((p) => p.id === id && p.creativeId === creative.id);
    if (existing) Object.assign(existing, payload);
    else state.packages.push({ id: uid("pkg"), ...payload });

    const prices = state.packages.filter((p) => p.creativeId === creative.id && p.isActive).map((p) => p.priceAmount);
    const profile = state.creatives.find((c) => c.id === creative.id);
    if (profile && prices.length) profile.startingPriceAmount = Math.min(...prices);
  });
  revalidatePath("/create/packages");
}

export async function addPortfolioItemAction(formData: FormData): Promise<void> {
  const { creative } = await requireCreative();
  const url = String(formData.get("url") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim();
  if (!url.startsWith("https://")) return;

  mutate((state) => {
    let collection = state.collections.find((c) => c.creativeId === creative.id);
    if (!collection) {
      collection = {
        id: uid("col"),
        creativeId: creative.id,
        title: "Selected work",
        description: "",
        isPublished: true,
      };
      state.collections.push(collection);
    }
    const item = {
      id: uid("item"),
      collectionId: collection.id,
      creativeId: creative.id,
      mediaType: "image" as const,
      storagePath: url,
      caption: caption || creative.displayName,
      altText: caption || `${creative.displayName} portfolio`,
      isPublished: true,
    };
    state.items.push(item);
    if (!collection.coverItemId) collection.coverItemId = item.id;
    if (!state.creatives.find((c) => c.id === creative.id)?.heroMediaUrl) {
      const profile = state.creatives.find((c) => c.id === creative.id);
      if (profile) profile.heroMediaUrl = url;
    }
  });
  revalidatePath("/create/portfolio");
}

export async function addAvailabilityBlockAction(formData: FormData): Promise<void> {
  const { creative } = await requireCreative();
  const date = String(formData.get("date") ?? "");
  if (!date) return;
  mutate((state) => {
    state.availabilityBlocks.push({
      id: uid("blk"),
      creativeId: creative.id,
      date,
      kind: "unavailable",
    });
  });
  revalidatePath("/create/availability");
}

export async function submitForReviewAction(formData: FormData): Promise<void> {
  void formData;
  const { creative } = await requireCreative();
  const { getState } = await import("@/lib/db/store");
  const state = getState();
  const items = state.items.filter((i) => i.creativeId === creative.id);
  const packages = state.packages.filter((p) => p.creativeId === creative.id);
  if (creative.about.length < 120) return;
  if (items.length < 8) return;
  if (packages.length < 1) return;

  mutate((s) => {
    const row = s.creatives.find((c) => c.id === creative.id);
    if (row) {
      row.status = "pending_review";
      row.updatedAt = nowIso();
    }
  });
  revalidatePath("/create");
}
