import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetRateLimitStore } from "@/lib/security/rate-limit";

const createMock = vi.fn();

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-forwarded-for": "203.0.113.10" })),
}));

vi.mock("@/lib/database/prisma", () => ({
  prisma: {
    lead: {
      create: (...args: unknown[]) => createMock(...args),
    },
  },
}));

import { submitLeadAction } from "@/modules/leads/presentation/actions/submit-lead-action";

describe("submitLeadAction (integración)", () => {
  beforeEach(() => {
    resetRateLimitStore();
    createMock.mockReset();
    delete process.env.RESEND_API_KEY;
  });

  const validInput = {
    fullName: "Ana Torres",
    email: "ANA@EXPORT.COM",
    phone: "+58 412 555 0099",
    company: "Global Metals",
    serviceType: "compra_exportacion",
    message: "Solicitamos información de volúmenes disponibles de cobre y latón.",
    acceptPrivacy: true,
    website: "",
  };

  it("valida, persiste en PrismaLeadRepository y retorna éxito", async () => {
    createMock.mockResolvedValue({
      id: "cl_123",
      fullName: "Ana Torres",
      email: "ana@export.com",
      phone: "+58 412 555 0099",
      company: "Global Metals",
      serviceType: "compra_exportacion",
      message: validInput.message,
      source: "landing_contact_form",
      status: "NEW",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const result = await submitLeadAction(validInput);

    expect(result.success).toBe(true);
    expect(createMock).toHaveBeenCalledTimes(1);
    expect(createMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        email: "ana@export.com",
        status: "NEW",
        source: "landing_contact_form",
      }),
    });
  });

  it("rechaza entradas inválidas sin tocar la base de datos", async () => {
    const result = await submitLeadAction({
      ...validInput,
      email: "no-es-correo",
    });

    expect(result.success).toBe(false);
    expect(result.fieldErrors?.email).toBeDefined();
    expect(createMock).not.toHaveBeenCalled();
  });

  it("aplica rate limiting tras múltiples envíos desde la misma IP", async () => {
    createMock.mockResolvedValue({
      id: "cl_rl",
      fullName: "Ana Torres",
      email: "ana@export.com",
      phone: "+58 412 555 0099",
      company: "Global Metals",
      serviceType: "compra_exportacion",
      message: validInput.message,
      source: "landing_contact_form",
      status: "NEW",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    for (let i = 0; i < 5; i++) {
      const ok = await submitLeadAction(validInput);
      expect(ok.success).toBe(true);
    }

    const blocked = await submitLeadAction(validInput);
    expect(blocked.success).toBe(false);
    expect(blocked.message).toMatch(/varias solicitudes recientes/i);
    expect(createMock).toHaveBeenCalledTimes(5);
  });
});
