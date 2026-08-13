import { describe, expect, it } from "vitest";
import { canTransition, isReviewable, transition } from "./state-machine";

describe("booking state machine", () => {
  it("moves requested to accepted", () => {
    expect(transition("requested", "accept")).toBe("accepted");
  });

  it("moves requested to declined", () => {
    expect(transition("requested", "decline")).toBe("declined");
  });

  it("allows customer cancel only while requested", () => {
    expect(canTransition("requested", "cancel")).toBe(true);
    expect(canTransition("accepted", "cancel")).toBe(false);
  });

  it("completes only from accepted", () => {
    expect(transition("accepted", "complete")).toBe("completed");
    expect(() => transition("requested", "complete")).toThrow(/BOOKING_INVALID_TRANSITION/);
  });

  it("only completed bookings are reviewable", () => {
    expect(isReviewable("completed")).toBe(true);
    expect(isReviewable("accepted")).toBe(false);
  });
});
