import { matchingPort } from "@/lib/matching/port";
import { getState, mutate } from "@/lib/db/store";
import { nowIso, uid } from "@/lib/utils";
import type {
  Booking,
  Conversation,
  CreativeCard,
  CreativeProfile,
  Medium,
  Message,
  Review,
  SearchQuery,
  SessionUser,
} from "@/lib/types";

export function getCategories() {
  return getState().categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getLocations() {
  return getState().locations.filter((l) => l.isActive);
}

export function getCategory(slug: string) {
  return getState().categories.find((c) => c.slug === slug);
}

export function getLocation(slug: string) {
  return getState().locations.find((l) => l.slug === slug);
}

export function isVerified(creativeId: string) {
  const checks = getState().verifications.filter((v) => v.creativeId === creativeId && v.status === "verified");
  return checks.some((c) => c.kind === "portfolio" || c.kind === "identity");
}

export function coverFor(creative: CreativeProfile) {
  const collection = getState().collections.find((c) => c.creativeId === creative.id && c.isPublished);
  const cover = getState().items.find((i) => i.id === collection?.coverItemId) ?? getState().items.find((i) => i.creativeId === creative.id);
  return cover?.storagePath ?? creative.heroMediaUrl;
}

export function toCard(creative: CreativeProfile): CreativeCard {
  const state = getState();
  const location = state.locations.find((l) => l.id === creative.primaryLocationId);
  const specialty = state.categories.find((c) => c.id === creative.categoryIds[0])?.name ?? creative.headline;
  const mediums = [...new Set(state.services.filter((s) => s.creativeId === creative.id).map((s) => s.medium))] as Medium[];
  return {
    id: creative.id,
    slug: creative.slug,
    displayName: creative.displayName,
    headline: creative.headline,
    about: creative.about,
    profilePhotoUrl: creative.profilePhotoUrl,
    coverImageUrl: coverFor(creative),
    locationName: location?.name ?? "",
    locationSlug: location?.slug ?? "",
    specialty,
    ratingAvg: creative.ratingAvg,
    ratingCount: creative.ratingCount,
    startingPriceAmount: creative.startingPriceAmount,
    currency: creative.currency,
    verified: isVerified(creative.id),
    featured: Boolean(creative.featuredUntil && new Date(creative.featuredUntil) > new Date()),
    droneAvailable: creative.droneAvailable,
    studioAvailable: creative.studioAvailable,
    travels: creative.travels,
    mediums: mediums.length ? mediums : ["photography"],
    categorySlugs: creative.categoryIds.map((id) => state.categories.find((c) => c.id === id)?.slug).filter(Boolean) as string[],
  };
}

export function liveCreatives() {
  return getState().creatives.filter((c) => c.status === "live");
}

export function featuredCreatives() {
  return liveCreatives().filter((c) => c.featuredUntil).map(toCard);
}

export function getCreativeBySlug(slug: string) {
  return getState().creatives.find((c) => c.slug === slug);
}

export function getCreativeById(id: string) {
  return getState().creatives.find((c) => c.id === id);
}

export function getCreativeByUserId(userId: string) {
  return getState().creatives.find((c) => c.userId === userId);
}

export function getProfileBundle(slug: string) {
  const creative = getCreativeBySlug(slug);
  if (!creative) return null;
  const state = getState();
  const location = state.locations.find((l) => l.id === creative.primaryLocationId);
  const services = state.services.filter((s) => s.creativeId === creative.id && s.isActive);
  const packages = state.packages.filter((p) => p.creativeId === creative.id && p.isActive);
  const collections = state.collections.filter((c) => c.creativeId === creative.id && c.isPublished);
  const items = state.items.filter((i) => i.creativeId === creative.id && i.isPublished);
  const reviews = state.reviews.filter((r) => r.creativeId === creative.id && r.status === "published");
  const blocks = state.availabilityBlocks.filter((b) => b.creativeId === creative.id);
  const verifications = state.verifications.filter((v) => v.creativeId === creative.id && v.status === "verified");
  return { creative, location, services, packages, collections, items, reviews, blocks, verifications, card: toCard(creative) };
}

export async function searchCreatives(query: SearchQuery) {
  const state = getState();
  let list = liveCreatives();

  if (query.location) {
    const loc = state.locations.find((l) => l.slug === query.location);
    if (loc) list = list.filter((c) => c.primaryLocationId === loc.id);
  }

  if (query.category) {
    const cat = state.categories.find((c) => c.slug === query.category);
    if (cat) list = list.filter((c) => c.categoryIds.includes(cat.id));
  }

  if (query.type && query.type !== "both") {
    list = list.filter((c) => {
      const mediums = state.services.filter((s) => s.creativeId === c.id).map((s) => s.medium);
      return mediums.includes(query.type!) || mediums.includes("both");
    });
  }

  if (query.maxPrice) list = list.filter((c) => c.startingPriceAmount <= query.maxPrice!);
  if (query.minPrice) list = list.filter((c) => c.startingPriceAmount >= query.minPrice!);
  if (query.minRating) list = list.filter((c) => c.ratingAvg >= query.minRating!);
  if (query.drone) list = list.filter((c) => c.droneAvailable);
  if (query.studio) list = list.filter((c) => c.studioAvailable);
  if (query.travel) list = list.filter((c) => c.travels);

  if (query.date) {
    list = list.filter((c) => !state.availabilityBlocks.some((b) => b.creativeId === c.id && b.date === query.date && b.kind !== "hold"));
  }

  const cards = list.map(toCard);
  return matchingPort.rank({ query, candidates: cards });
}

export function getUserByEmail(email: string) {
  return getState().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function getUserById(id: string) {
  return getState().users.find((u) => u.id === id);
}

export function toSession(user: { id: string; email: string; fullName: string; avatarUrl?: string; roles: SessionUser["roles"] }): SessionUser {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    roles: user.roles,
  };
}

export function favoriteIdsFor(userId: string) {
  return new Set(getState().favorites.filter((f) => f.userId === userId).map((f) => f.creativeId));
}

export function toggleFavorite(userId: string, creativeId: string) {
  return mutate((state) => {
    const existing = state.favorites.find((f) => f.userId === userId && f.creativeId === creativeId);
    if (existing) {
      state.favorites = state.favorites.filter((f) => f !== existing);
      return false;
    }
    state.favorites.push({ userId, creativeId, createdAt: nowIso() });
    return true;
  });
}

export function savedCreatives(userId: string) {
  const ids = favoriteIdsFor(userId);
  return liveCreatives().filter((c) => ids.has(c.id)).map(toCard);
}

export function bookingsForCustomer(userId: string) {
  return getState().bookings.filter((b) => b.customerId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function bookingsForCreative(creativeId: string) {
  return getState().bookings.filter((b) => b.creativeId === creativeId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getBooking(id: string) {
  return getState().bookings.find((b) => b.id === id);
}

export function notify(userId: string, input: { type: string; title: string; body: string; href?: string }) {
  mutate((state) => {
    state.notifications.unshift({
      id: uid("ntf"),
      userId,
      type: input.type,
      title: input.title,
      body: input.body,
      href: input.href,
      readAt: null,
      createdAt: nowIso(),
    });
  });
}

export function unreadCount(userId: string) {
  return getState().notifications.filter((n) => n.userId === userId && !n.readAt).length;
}

export function userNotifications(userId: string) {
  return getState().notifications.filter((n) => n.userId === userId).slice(0, 20);
}

export function markNotificationsRead(userId: string) {
  mutate((state) => {
    state.notifications.forEach((n) => {
      if (n.userId === userId && !n.readAt) n.readAt = nowIso();
    });
  });
}

export function openConversation(input: { userIds: string[]; bookingId?: string }) {
  return mutate((state) => {
    const existing = input.bookingId
      ? state.conversations.find((c) => c.bookingId === input.bookingId)
      : state.conversations.find(
          (c) => !c.bookingId && input.userIds.every((id) => c.participantIds.includes(id)) && c.participantIds.length === input.userIds.length,
        );
    if (existing) return existing;
    const conversation: Conversation = {
      id: uid("convo"),
      bookingId: input.bookingId,
      participantIds: input.userIds,
      lastMessageAt: nowIso(),
      createdAt: nowIso(),
    };
    state.conversations.push(conversation);
    return conversation;
  });
}

export function addMessage(input: { conversationId: string; senderId: string | null; body: string; kind?: Message["kind"] }) {
  return mutate((state) => {
    const message: Message = {
      id: uid("msg"),
      conversationId: input.conversationId,
      senderId: input.senderId,
      kind: input.kind ?? "text",
      body: input.body,
      createdAt: nowIso(),
    };
    state.messages.push(message);
    const conversation = state.conversations.find((c) => c.id === input.conversationId);
    if (conversation) conversation.lastMessageAt = message.createdAt;
    return message;
  });
}

export function conversationsFor(userId: string) {
  const state = getState();
  return state.conversations
    .filter((c) => c.participantIds.includes(userId))
    .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt))
    .map((conversation) => {
      const last = [...state.messages].reverse().find((m) => m.conversationId === conversation.id);
      const otherId = conversation.participantIds.find((id) => id !== userId);
      const other = otherId ? getUserById(otherId) : undefined;
      const booking = conversation.bookingId ? getBooking(conversation.bookingId) : undefined;
      const creative = booking ? getCreativeById(booking.creativeId) : other ? getCreativeByUserId(other.id) : undefined;
      const read = state.reads.find((r) => r.conversationId === conversation.id && r.userId === userId);
      const unread = state.messages.some((m) => m.conversationId === conversation.id && m.createdAt > (read?.lastReadAt ?? "") && m.senderId !== userId);
      return { conversation, last, other, booking, creative, unread };
    });
}

export function threadFor(conversationId: string, userId: string) {
  const state = getState();
  const conversation = state.conversations.find((c) => c.id === conversationId && c.participantIds.includes(userId));
  if (!conversation) return null;
  const messages = state.messages.filter((m) => m.conversationId === conversationId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  mutate((s) => {
    const existing = s.reads.find((r) => r.conversationId === conversationId && r.userId === userId);
    if (existing) existing.lastReadAt = nowIso();
    else s.reads.push({ conversationId, userId, lastReadAt: nowIso() });
  });
  return { conversation, messages, booking: conversation.bookingId ? getBooking(conversation.bookingId) : undefined };
}

export function analyticsSnapshot() {
  const state = getState();
  return {
    users: state.users.length,
    liveCreatives: state.creatives.filter((c) => c.status === "live").length,
    pendingCreatives: state.creatives.filter((c) => c.status === "pending_review").length,
    bookings: state.bookings.length,
    requested: state.bookings.filter((b) => b.status === "requested").length,
    accepted: state.bookings.filter((b) => b.status === "accepted").length,
    completed: state.bookings.filter((b) => b.status === "completed").length,
    reviews: state.reviews.filter((r) => r.status === "published").length,
    acceptRate:
      state.bookings.filter((b) => ["accepted", "completed", "declined"].includes(b.status)).length === 0
        ? 0
        : Math.round(
            (state.bookings.filter((b) => b.status === "accepted" || b.status === "completed").length /
              state.bookings.filter((b) => ["accepted", "completed", "declined"].includes(b.status)).length) *
              100,
          ),
  };
}

export function reviewForBooking(bookingId: string): Review | undefined {
  return getState().reviews.find((r) => r.bookingId === bookingId);
}

export function customerReviews(userId: string) {
  return getState().reviews.filter((r) => r.customerId === userId);
}

export function attachBookingConversation(booking: Booking, customerId: string, creativeUserId: string) {
  const conversation = openConversation({ userIds: [customerId, creativeUserId], bookingId: booking.id });
  mutate((state) => {
    const row = state.bookings.find((b) => b.id === booking.id);
    if (row) row.conversationId = conversation.id;
  });
  return conversation;
}
