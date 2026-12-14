import { describe, expect, it, vi } from "vitest";
import { CreateLeadUseCase } from "@/modules/leads/application/use-cases/create-lead";
import type { LeadNotifier } from "@/modules/leads/domain/contracts/lead-notifier";
import type { LeadRepository } from "@/modules/leads/domain/contracts/lead-repository";
import type { Lead, NewLeadData } from "@/modules/leads/domain/entities/lead";

function createFakeLead(data: NewLeadData): Lead {
  const now = new Date("2026-12-13T16:00:00.000Z");
  return {
    id: "lead_test_123",
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    company: data.company,
    serviceType: data.serviceType,
    message: data.message,
    source: data.source,
    status: "NEW",
    createdAt: now,
    updatedAt: now,
  };
}

describe("CreateLeadUseCase", () => {
  it("normaliza campos, persiste el lead y dispara la notificación", async () => {
    const createMock = vi.fn(async (data: NewLeadData) => createFakeLead(data));
    const notifyMock = vi.fn(async () => undefined);

    const repo: LeadRepository = { create: createMock };
    const notifier: LeadNotifier = { notifyNewLead: notifyMock };
    const useCase = new CreateLeadUseCase(repo, notifier);

    const result = await useCase.execute({
      fullName: "  María Rodríguez ",
      email: " MARIA@TEST.COM ",
      phone: " +58 412 111 2233 ",
      company: "   ",
      serviceType: "venta_material",
      message: " Tengo 2 toneladas de cobre limpio para vender. ",
    });

    expect(result.leadId).toBe("lead_test_123");
    expect(createMock).toHaveBeenCalledWith({
      fullName: "María Rodríguez",
      email: "maria@test.com",
      phone: "+58 412 111 2233",
      company: null,
      serviceType: "venta_material",
      message: "Tengo 2 toneladas de cobre limpio para vender.",
      source: "landing_contact_form",
    });
    expect(notifyMock).toHaveBeenCalledTimes(1);
  });

  it("no falla el caso de uso si el notificador arroja un error", async () => {
    const repo: LeadRepository = {
      create: vi.fn(async (data: NewLeadData) => createFakeLead(data)),
    };
    const notifier: LeadNotifier = {
      notifyNewLead: vi.fn(async () => {
        throw new Error("Resend temporalmente no disponible");
      }),
    };

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const useCase = new CreateLeadUseCase(repo, notifier);

    const result = await useCase.execute({
      fullName: "Pedro Pérez",
      email: "pedro@example.com",
      phone: "+58 414 000 1122",
      serviceType: "consulta_general",
      message: "Quisiera información sobre recepción en Coro.",
    });

    expect(result.leadId).toBe("lead_test_123");
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
