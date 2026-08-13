import type { Booking, Review } from "@/lib/types";
import { isReviewable } from "@/lib/domain/booking/state-machine";

export function canCustomerReview(input: {
  booking: Booking;
  customerId: string;
  existing: Review | undefined;
}) {
  return (
    input.booking.customerId === input.customerId &&
    isReviewable(input.booking.status) &&
    !input.existing
  );
}
