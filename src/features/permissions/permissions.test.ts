import { describe, expect, it } from "vitest";
import { can } from "./permissions";

describe("permissions", () => {
  it("allows admins to update team roles", () => {
    expect(can("admin", "team.role.update")).toBe(true);
  });

  it("prevents viewers from viewing billing records", () => {
    expect(can("viewer", "billing.view")).toBe(false);
  });

  it("allows support users to assign tickets without exposing billing", () => {
    expect(can("support", "ticket.assign")).toBe(true);
    expect(can("support", "billing.view")).toBe(false);
  });
});

