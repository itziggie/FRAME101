import type { BookingStatus } from "@/lib/types";

export type BookingAction = "accept" | "decline" | "cancel" | "complete";

const transitions: Record<BookingStatus, Partial<Record<BookingAction, BookingStatus>>> = {
  requested: {
    accept: "accepted",
    decline: "declined",
    cancel: "cancelled",
  },
  accepted: {
    complete: "completed",
  },
  declined: {},
  cancelled: {},
  completed: {},
};

export function canTransition(from: BookingStatus, action: BookingAction) {
  return Boolean(transitions[from][action]);
}

export function transition(from: BookingStatus, action: BookingAction): BookingStatus {
  const next = transitions[from][action];
  if (!next) {
    throw new Error(`BOOKING_INVALID_TRANSITION:${from}:${action}`);
  }
  return next;
}

export function isOpenRequest(status: BookingStatus) {
  return status === "requested";
}

export function isReviewable(status: BookingStatus) {
  return status === "completed";
}
