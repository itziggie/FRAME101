import { describe, expect, it } from "vitest";
import { verifyPassword } from "@/lib/auth/password";
import { createSeedState, DEMO_PASSWORD } from "@/lib/db/seed-data";

const demos = [
  { email: "amelia@frame.test", roles: ["customer"] },
  { email: "sofia@frame.test", roles: ["creative", "customer"] },
  { email: "admin@frame.test", roles: ["admin", "customer"] },
  { email: "newcreative@frame.test", roles: ["creative"] },
];

describe("seeded demo accounts", () => {
  const state = createSeedState();

  it.each(demos)("authenticates $email with the demo password", ({ email, roles }) => {
    const user = state.users.find((row) => row.email === email);
    expect(user).toBeDefined();
    expect(user?.status).toBe("active");
    expect(verifyPassword(DEMO_PASSWORD, user!.passwordHash)).toBe(true);
    expect(user!.roles).toEqual(expect.arrayContaining(roles));
  });

  it("rejects an incorrect password", () => {
    const user = state.users.find((row) => row.email === "amelia@frame.test");
    expect(verifyPassword("wrong-password", user!.passwordHash)).toBe(false);
  });

  it("prices packages in EGP", () => {
    expect(state.creatives.every((creative) => creative.currency === "EGP")).toBe(true);
    expect(state.packages.every((pkg) => pkg.currency === "EGP")).toBe(true);
    expect(state.locations.every((location) => location.countryCode === "EG")).toBe(true);
  });
});
