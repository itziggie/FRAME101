"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth/session";
import { market } from "@/lib/config/market";
import { getUserByEmail, toSession } from "@/lib/db/queries";
import { mutate } from "@/lib/db/store";
import { nowIso, slugify, uid } from "@/lib/utils";
import { analytics } from "@/lib/analytics/port";
import type { Role } from "@/lib/types";

export type AuthState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  ok?: boolean;
};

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

function safeNext(path?: string) {
  return path && path.startsWith("/") && !path.startsWith("//") ? path : null;
}

export async function signupAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    intent: formData.get("intent") ?? "customer",
  });
  if (!parsed.success) {
    return { error: "Please complete all fields. Password must be at least 8 characters." };
  }

  if (getUserByEmail(parsed.data.email)) {
    return { error: "An account with that email already exists." };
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
      locale: market.locale,
      timezone: market.timezone,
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
      state.creatives.push({
        id: uid("cre"),
        userId: created.id,
        slug,
        displayName: parsed.data.fullName,
        headline: "",
        about: "",
        profilePhotoUrl: "",
        heroMediaUrl: "",
        heroMediaType: "image",
        primaryLocationId: state.locations[0]?.id ?? "loc_cairo",
        travelRadiusKm: 40,
        travels: true,
        studioAvailable: false,
        droneAvailable: false,
        yearsExperience: 1,
        startingPriceAmount: 0,
        currency: market.currency,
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
  redirect(roles.includes("creative") ? "/create" : "/studio");
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });
  if (!parsed.success) return { error: "Enter a valid email and password." };

  const user = getUserByEmail(parsed.data.email);
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return { error: "Those details do not match an account." };
  }
  if (user.status !== "active") {
    return { error: "This account has been disabled. Contact Frame if you need it restored." };
  }

  await setSessionCookie(toSession(user));
  const next = safeNext(parsed.data.next);
  if (next) redirect(next);
  if (user.roles.includes("admin")) redirect("/admin");
  if (user.roles.includes("creative")) redirect("/create");
  redirect("/studio");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}

export async function updateSettingsAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  if (fullName.length < 2) return { error: "Name is too short." };
  const { readSession } = await import("@/lib/auth/session");
  const session = await readSession();
  if (!session) return { error: "Please sign in again." };

  const user = mutate((state) => {
    const row = state.users.find((u) => u.id === session.id);
    if (!row) return null;
    row.fullName = fullName;
    if (email) row.email = email.toLowerCase();
    return row;
  });
  if (!user) return { error: "Account not found." };
  await setSessionCookie(toSession(user));
  return { ok: true };
}
