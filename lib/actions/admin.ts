"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth/session";
import { mutate } from "@/lib/db/store";
import { nowIso, slugify, uid } from "@/lib/utils";

async function requireAdmin() {
  const session = await readSession();
  if (!session?.roles.includes("admin")) redirect("/");
  return session;
}

export async function decideCreativeAction(formData: FormData) {
  const session = await requireAdmin();
  const creativeId = String(formData.get("creativeId") ?? "");
  const decision = String(formData.get("decision") ?? "");
  const note = String(formData.get("note") ?? "");

  mutate((state) => {
    const creative = state.creatives.find((c) => c.id === creativeId);
    if (!creative) return;
    if (decision === "approve") {
      creative.status = "live";
      creative.publishedAt = nowIso();
      ["identity", "portfolio", "email"].forEach((kind) => {
        const check = state.verifications.find((v) => v.creativeId === creativeId && v.kind === kind);
        if (check) {
          check.status = "verified";
          check.decidedAt = nowIso();
        } else {
          state.verifications.push({
            id: uid("ver"),
            creativeId,
            kind: kind as "identity",
            status: "verified",
            decidedAt: nowIso(),
          });
        }
      });
    } else if (decision === "reject") {
      creative.status = "rejected";
    } else {
      creative.status = "draft";
    }
    state.audit.push({
      id: uid("aud"),
      actorId: session.id,
      action: `creative_${decision}`,
      entityType: "creative",
      entityId: creativeId,
      metadata: { note },
      createdAt: nowIso(),
    });
  });
  revalidatePath("/admin/verification");
  revalidatePath("/search");
}

export async function featureCreativeAction(formData: FormData) {
  await requireAdmin();
  const creativeId = String(formData.get("creativeId") ?? "");
  mutate((state) => {
    const creative = state.creatives.find((c) => c.id === creativeId);
    if (!creative) return;
    creative.featuredUntil = creative.featuredUntil ? null : "2027-12-31T00:00:00.000Z";
  });
  revalidatePath("/admin/creatives");
  revalidatePath("/");
}

export async function hideReviewAction(formData: FormData) {
  await requireAdmin();
  const reviewId = String(formData.get("reviewId") ?? "");
  mutate((state) => {
    const review = state.reviews.find((r) => r.id === reviewId);
    if (review) review.status = review.status === "hidden" ? "published" : "hidden";
  });
  revalidatePath("/admin/reviews");
}

export async function disableUserAction(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  mutate((state) => {
    const user = state.users.find((u) => u.id === userId);
    if (user && !user.roles.includes("admin")) {
      user.status = user.status === "disabled" ? "active" : "disabled";
    }
  });
  revalidatePath("/admin/users");
}

export async function saveTaxonomyAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const kind = String(formData.get("kind") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;
  mutate((state) => {
    if (kind === "category") {
      state.categories.push({
        id: uid("cat"),
        slug: slugify(name),
        name,
        kind: "both",
        description: String(formData.get("description") ?? ""),
        heroImageUrl: state.categories[0]?.heroImageUrl ?? "",
        sortOrder: state.categories.length + 1,
        isActive: true,
      });
    } else {
      state.locations.push({
        id: uid("loc"),
        slug: slugify(name),
        name,
        countryCode: "GB",
        isActive: true,
      });
    }
  });
  revalidatePath("/admin/categories");
  revalidatePath("/admin/locations");
}
