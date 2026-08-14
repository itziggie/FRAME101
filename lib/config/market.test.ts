import { describe, expect, it } from "vitest";
import { egp, formatMoney, market } from "./market";

describe("market currency", () => {
  it("uses EGP in Egypt", () => {
    expect(market.currency).toBe("EGP");
    expect(market.locale).toBe("en-EG");
    expect(market.timezone).toBe("Africa/Cairo");
  });

  it("formats whole pounds as EGP without a dollar sign", () => {
    const formatted = formatMoney(egp(2500));
    expect(formatted.startsWith("EGP ")).toBe(true);
    expect(formatted).toContain("2");
    expect(formatted).toContain("500");
    expect(formatted).not.toMatch(/\$|USD|£|GBP/);
  });

  it("stores amounts in minor units", () => {
    expect(egp(15000)).toBe(1_500_000);
  });
});
