import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimitStore } from "@/lib/security/rate-limit";

describe("checkRateLimit", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("permite solicitudes dentro del límite y bloquea al superarlo", () => {
    const key = "lead:192.0.2.1";
    const now = 1_000_000;

    for (let i = 0; i < 5; i++) {
      const res = checkRateLimit(key, { maxRequests: 5, windowMs: 60_000, now });
      expect(res.allowed).toBe(true);
    }

    const blocked = checkRateLimit(key, { maxRequests: 5, windowMs: 60_000, now });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBe(60);
  });

  it("reinicia el contador cuando vence la ventana", () => {
    const key = "lead:192.0.2.2";
    const t0 = 1_000_000;

    checkRateLimit(key, { maxRequests: 1, windowMs: 10_000, now: t0 });
    expect(checkRateLimit(key, { maxRequests: 1, windowMs: 10_000, now: t0 }).allowed).toBe(
      false,
    );
    expect(
      checkRateLimit(key, { maxRequests: 1, windowMs: 10_000, now: t0 + 10_001 }).allowed,
    ).toBe(true);
  });
});
