import { describe, expect, it } from "vitest";
import { ADMIN_EMAIL_LIMITS, validateAdminEmail } from "@/lib/adminEmail";

describe("admin email validation", () => {
  it("requires a subject", () => {
    expect(validateAdminEmail("  ", "Your account is ready.")).toBe("Add a subject before sending.");
  });

  it("requires a message", () => {
    expect(validateAdminEmail("Account update", "  ")).toBe("Write a message before sending.");
  });

  it("rejects an overlong subject", () => {
    expect(validateAdminEmail("a".repeat(ADMIN_EMAIL_LIMITS.subject + 1), "Message")).toContain("subject");
  });

  it("rejects an overlong message", () => {
    expect(validateAdminEmail("Subject", "a".repeat(ADMIN_EMAIL_LIMITS.message + 1))).toContain("message");
  });

  it("accepts a complete account message", () => {
    expect(validateAdminEmail("Account update", "Your account is ready.")).toBeNull();
  });
});
