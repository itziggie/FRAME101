"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { analytics } from "@/lib/analytics/port";
import { readSession } from "@/lib/auth/session";
import { transition } from "@/lib/domain/booking/state-machine";
import { canCustomerReview } from "@/lib/domain/review/eligibility";
import {
  addMessage,
  attachBookingConversation,
  getBooking,
  getCreativeById,
  getCreativeBySlug,
  getCreativeByUserId,
  getUserById,
  notify,
  openConversation,
  reviewForBooking,
  toggleFavorite,
} from "@/lib/db/queries";
import { mutate } from "@/lib/db/store";
import { market } from "@/lib/config/market";
import { nowIso, uid } from "@/lib/utils";

export type FormState = { error?: string };

export async function toggleFavoriteAction(creativeId: string) {
  const session = await readSession();
  if (!session) redirect("/login");
  const saved = toggleFavorite(session.id, creativeId);
  analytics.track({ name: "creative_saved", props: { creativeId, saved } });
  revalidatePath("/search");
  revalidatePath("/studio/saved");
  return saved;
}

const bookingSchema = z.object({
  slug: z.string(),
  packageId: z.string(),
  scheduledDate: z.string().min(8),
  startTime: z.string().min(4),
  venueName: z.string().min(2),
  venueAddress: z.string().optional(),
  requirements: z.string().optional(),
});

export async function requestBookingAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const session = await readSession();
  if (!session) redirect(`/login?next=/creatives/${formData.get("slug")}`);

  const parsed = bookingSchema.safeParse({
    slug: formData.get("slug"),
    packageId: formData.get("packageId"),
    scheduledDate: formData.get("scheduledDate"),
    startTime: formData.get("startTime"),
    venueName: formData.get("venueName"),
    venueAddress: formData.get("venueAddress"),
    requirements: formData.get("requirements"),
  });
  if (!parsed.success) {
    return { error: "Please choose a package, date, time, and location for this request." };
  }

  const creative = getCreativeBySlug(parsed.data.slug);
  if (!creative || creative.status !== "live") {
    return { error: "This creative is not available to book right now." };
  }
  if (creative.userId === session.id) {
    return { error: "You cannot request a booking with your own profile." };
  }

  const pkg = mutate((state) => state.packages.find((p) => p.id === parsed.data.packageId && p.creativeId === creative.id));
  if (!pkg) return { error: "That package is no longer available." };

  const duplicate = mutate((state) =>
    state.bookings.find(
      (b) =>
        b.customerId === session.id &&
        b.creativeId === creative.id &&
        b.scheduledDate === parsed.data.scheduledDate &&
        b.status === "requested",
    ),
  );
  if (duplicate) {
    return { error: "You already have an open request with this creative on that date." };
  }

  const booking = mutate((state) => {
    const row = {
      id: uid("book"),
      customerId: session.id,
      creativeId: creative.id,
      serviceId: pkg.serviceId,
      packageId: pkg.id,
      status: "requested" as const,
      scheduledDate: parsed.data.scheduledDate,
      startTime: parsed.data.startTime,
      durationMinutes: pkg.durationMinutes,
      timezone: market.timezone,
      venueName: parsed.data.venueName,
      venueAddress: parsed.data.venueAddress ?? "",
      requirements: parsed.data.requirements ?? "",
      currency: pkg.currency,
      packageNameSnapshot: pkg.name,
      packagePriceAmount: pkg.priceAmount,
      inclusionsSnapshot: pkg.inclusions,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    state.bookings.push(row);
    return row;
  });

  const conversation = attachBookingConversation(booking, session.id, creative.userId);
  addMessage({
    conversationId: conversation.id,
    senderId: null,
    kind: "system",
    body: `${session.fullName} requested ${booking.packageNameSnapshot} on ${booking.scheduledDate} at ${booking.venueName}.`,
  });
  notify(creative.userId, {
    type: "booking_requested",
    title: "New booking request",
    body: `${session.fullName} requested ${booking.packageNameSnapshot} on ${booking.scheduledDate}.`,
    href: `/create/requests/${booking.id}`,
  });
  analytics.track({ name: "booking_requested", props: { bookingId: booking.id } });
  redirect(`/studio/bookings/${booking.id}`);
}

export async function bookingDecisionAction(formData: FormData): Promise<void> {
  const session = await readSession();
  if (!session) redirect("/login");
  const id = String(formData.get("bookingId") ?? "");
  const action = String(formData.get("action") ?? "") as "accept" | "decline" | "complete" | "cancel";
  const reason = String(formData.get("reason") ?? "");
  const booking = getBooking(id);
  if (!booking) return;

  const creative = getCreativeById(booking.creativeId);
  const isCreative = creative?.userId === session.id;
  const isCustomer = booking.customerId === session.id;

  if (action === "cancel" && !isCustomer) return;
  if ((action === "accept" || action === "decline" || action === "complete") && !isCreative) {
    return;
  }
  if (action === "decline" && reason.trim().length < 2) return;

  try {
    mutate((state) => {
      const row = state.bookings.find((b) => b.id === id);
      if (!row) throw new Error("BOOKING_NOT_FOUND");
      row.status = transition(row.status, action);
      row.updatedAt = nowIso();
      if (action === "decline") row.declineReason = reason;
      if (action === "complete") row.completedAt = nowIso();
      if (action === "accept") {
        state.availabilityBlocks.push({
          id: uid("blk"),
          creativeId: row.creativeId,
          date: row.scheduledDate,
          kind: "booked",
          bookingId: row.id,
        });
      }
    });
  } catch {
    return;
  }

  const convoId = booking.conversationId;
  if (convoId) {
    addMessage({
      conversationId: convoId,
      senderId: null,
      kind: "system",
      body:
        action === "accept"
          ? `${creative?.displayName ?? "The creative"} accepted this booking.`
          : action === "decline"
            ? `Request declined: ${reason}`
            : action === "complete"
              ? "The shoot was marked complete. A review can now be written."
              : "The request was cancelled.",
    });
  }

  if (action === "accept" || action === "decline") {
    notify(booking.customerId, {
      type: `booking_${action}ed`,
      title: action === "accept" ? "Your date is held" : "Request declined",
      body: action === "accept" ? `${creative?.displayName} accepted ${booking.packageNameSnapshot}.` : reason,
      href: `/studio/bookings/${booking.id}`,
    });
  }
  if (action === "complete") {
    notify(booking.customerId, {
      type: "booking_completed",
      title: "How was the shoot?",
      body: `Leave a review for ${creative?.displayName}.`,
      href: `/studio/reviews`,
    });
    mutate((state) => {
      const profile = state.creatives.find((c) => c.id === booking.creativeId);
      if (profile) profile.completedBookingsCount += 1;
    });
  }

  analytics.track({ name: `booking_${action}ed`, props: { bookingId: booking.id } });
  revalidatePath("/create/requests");
  revalidatePath("/studio/bookings");
  redirect(isCreative ? `/create/requests/${booking.id}` : `/studio/bookings/${booking.id}`);
}

export async function startMessageAction(formData: FormData): Promise<void> {
  const session = await readSession();
  const slug = String(formData.get("slug") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (!session) redirect(`/login?next=/creatives/${slug}`);
  if (body.length < 2) return;
  const creative = getCreativeBySlug(slug);
  if (!creative) return;
  const conversation = openConversation({ userIds: [session.id, creative.userId] });
  addMessage({ conversationId: conversation.id, senderId: session.id, body });
  notify(creative.userId, {
    type: "message",
    title: "New message",
    body: `${session.fullName} wrote to you.`,
    href: `/create/messages/${conversation.id}`,
  });
  analytics.track({ name: "message_sent", props: { conversationId: conversation.id } });
  redirect(`/studio/messages/${conversation.id}`);
}

export async function sendMessageAction(formData: FormData): Promise<void> {
  const session = await readSession();
  if (!session) redirect("/login");
  const conversationId = String(formData.get("conversationId") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  const returnTo = String(formData.get("returnTo") ?? `/studio/messages/${conversationId}`);
  if (body.length < 1) return;
  addMessage({ conversationId, senderId: session.id, body });
  const { getState } = await import("@/lib/db/store");
  const conversation = getState().conversations.find((c) => c.id === conversationId);
  conversation?.participantIds
    .filter((id) => id !== session.id)
    .forEach((id) =>
      notify(id, {
        type: "message",
        title: "New message",
        body: session.fullName,
        href: returnTo.includes("/create") ? `/create/messages/${conversationId}` : `/studio/messages/${conversationId}`,
      }),
    );
  revalidatePath(returnTo);
  redirect(returnTo);
}

const reviewSchema = z.object({
  bookingId: z.string(),
  overall: z.coerce.number().min(1).max(5),
  quality: z.coerce.number().min(1).max(5),
  communication: z.coerce.number().min(1).max(5),
  professionalism: z.coerce.number().min(1).max(5),
  value: z.coerce.number().min(1).max(5),
  punctuality: z.coerce.number().min(1).max(5),
  body: z.string().min(40),
});

export async function submitReviewAction(formData: FormData): Promise<void> {
  const session = await readSession();
  if (!session) redirect("/login");
  const parsed = reviewSchema.safeParse({
    bookingId: formData.get("bookingId"),
    overall: formData.get("overall"),
    quality: formData.get("quality"),
    communication: formData.get("communication"),
    professionalism: formData.get("professionalism"),
    value: formData.get("value"),
    punctuality: formData.get("punctuality"),
    body: formData.get("body"),
  });
  if (!parsed.success) return;

  const booking = getBooking(parsed.data.bookingId);
  if (!booking) return;
  if (!canCustomerReview({ booking, customerId: session.id, existing: reviewForBooking(booking.id) })) {
    return;
  }

  mutate((state) => {
    state.reviews.push({
      id: uid("rev"),
      bookingId: booking.id,
      customerId: session.id,
      creativeId: booking.creativeId,
      overall: parsed.data.overall,
      quality: parsed.data.quality,
      communication: parsed.data.communication,
      professionalism: parsed.data.professionalism,
      value: parsed.data.value,
      punctuality: parsed.data.punctuality,
      body: parsed.data.body,
      status: "published",
      createdAt: nowIso(),
    });
    const published = state.reviews.filter((r) => r.creativeId === booking.creativeId && r.status === "published");
    const profile = state.creatives.find((c) => c.id === booking.creativeId);
    if (profile) {
      profile.ratingCount = published.length;
      profile.ratingAvg = Number((published.reduce((sum, r) => sum + r.overall, 0) / published.length).toFixed(2));
    }
  });
  analytics.track({ name: "review_submitted", props: { bookingId: booking.id } });
  revalidatePath("/studio/reviews");
  const creative = getCreativeById(booking.creativeId);
  if (creative) revalidatePath(`/creatives/${creative.slug}`);
  redirect("/studio/reviews");
}

export async function replyReviewAction(formData: FormData): Promise<void> {
  const session = await readSession();
  if (!session) redirect("/login");
  const reviewId = String(formData.get("reviewId") ?? "");
  const reply = String(formData.get("reply") ?? "").trim();
  const creative = getCreativeByUserId(session.id);
  if (!creative || reply.length < 2) return;
  mutate((state) => {
    const review = state.reviews.find((r) => r.id === reviewId && r.creativeId === creative.id);
    if (review && !review.creativeReply) review.creativeReply = reply;
  });
  revalidatePath("/create/reviews");
}

void getUserById;
