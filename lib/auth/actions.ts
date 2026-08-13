"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth/session";
import { getUserByEmail, toSession } from "@/lib/db/queries";
import { mutate } from "@/lib/db/store";
import { nowIso, slugify, uid } from "@/lib/utils";
import { analytics } from "@/lib/analytics/port";
import type { Role } from "@/lib/types";

const signupSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  intent: z.enum(["customer", "creative", "both"]),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  next: z.string().optional(),
});

export async function signupAction(formData: FormData): Promise<void> {
  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    intent: formData.get("intent") ?? "customer",
  });
  if (!parsed.success) return;

  if (getUserByEmail(parsed.data.email)) {
    return;
  }

  const roles: Role[] =
    parsed.data.intent === "both"
      ? ["customer", "creative"]
      : parsed.data.intent === "creative"
        ? ["creative"]
        : ["customer"];

  const user = mutate((state) => {
    const created = {
      id: uid("user"),
      email: parsed.data.email.toLowerCase(),
      passwordHash: hashPassword(parsed.data.password),
      fullName: parsed.data.fullName,
      emailVerifiedAt: nowIso(),
      locale: "en-GB",
      timezone: "Europe/London",
      status: "active" as const,
      roles: [...roles],
      createdAt: nowIso(),
    };
    state.users.push(created);
    if (roles.includes("creative")) {
      const slugBase = slugify(parsed.data.fullName) || "creative";
      let slug = slugBase;
      let n = 2;
      while (state.creatives.some((c) => c.slug === slug)) {
        slug = `${slugBase}-${n++}`;
      }
      const creativeId = uid("cre");
      state.creatives.push({
        id: creativeId,
        userId: created.id,
        slug,
        displayName: parsed.data.fullName,
        headline: "",
        about: "",
        profilePhotoUrl: "",
        heroMediaUrl: "",
        heroMediaType: "image",
        primaryLocationId: state.locations[0]?.id ?? "loc_london",
        travelRadiusKm: 40,
        travels: true,
        studioAvailable: false,
        droneAvailable: false,
        yearsExperience: 1,
        startingPriceAmount: 0,
        currency: "GBP",
        responseRate: 0,
        avgResponseMinutes: 0,
        completedBookingsCount: 0,
        ratingAvg: 0,
        ratingCount: 0,
        status: "draft",
        featuredUntil: null,
        publishedAt: null,
        categoryIds: [],
        styleTags: [],
        equipment: [],
        faqs: [],
        createdAt: nowIso(),
        updatedAt: nowIso(),
      });
    }
    return created;
  });

  analytics.track({ name: "signup_completed", props: { role: parsed.data.intent } });
  await setSessionCookie(toSession(user));
  redirect(roles.includes("creative") && !roles.includes("customer") ? "/create" : "/studio");
}

export async function loginAction(formData: FormData): Promise<void> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });
  if (!parsed.success) return;

  const user = getUserByEmail(parsed.data.email);
  if (!user || user.status !== "active" || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return;
  }

  await setSessionCookie(toSession(user));
  const next = parsed.data.next?.startsWith("/") ? parsed.data.next : null;
  if (next) redirect(next);
  if (user.roles.includes("admin")) redirect("/admin");
  if (user.roles.includes("creative") && !user.roles.includes("customer")) redirect("/create");
  redirect("/studio");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}

export async function updateSettingsAction(formData: FormData): Promise<void> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  if (fullName.length < 2) return;
  const { readSession } = await import("@/lib/auth/session");
  const session = await readSession();
  if (!session) return;

  const user = mutate((state) => {
    const row = state.users.find((u) => u.id === session.id);
    if (!row) return null;
    row.fullName = fullName;
    if (email) row.email = email.toLowerCase();
    return row;
  });
  if (!user) return;
  await setSessionCookie(toSession(user));
}
