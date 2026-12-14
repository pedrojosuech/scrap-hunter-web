import { describe, expect, it } from "vitest";
import { createLeadSchema } from "@/lib/validation/lead-schema";

describe("createLeadSchema", () => {
  const validPayload = {
    fullName: "Carlos Mendoza",
    email: "CARLOS@EMPRESA.COM",
    phone: "+58 412 555 1234",
    company: "Metalúrgica del Caribe",
    serviceType: "compra_exportacion" as const,
    message: "Requerimos cotización para suministro mensual de cobre y latón.",
    acceptPrivacy: true as const,
    website: "",
  };

  it("acepta una solicitud válida y normaliza el correo a minúsculas", () => {
    const result = createLeadSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("carlos@empresa.com");
      expect(result.data.fullName).toBe("Carlos Mendoza");
    }
  });

  it("rechaza correos inválidos y mensajes demasiado cortos", () => {
    const result = createLeadSchema.safeParse({
      ...validPayload,
      email: "correo-invalido",
      message: "Hola",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.email).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });

  it("exige aceptación de la política de privacidad", () => {
    const result = createLeadSchema.safeParse({
      ...validPayload,
      acceptPrivacy: false,
    });

    expect(result.success).toBe(false);
  });

  it("detecta cuando el campo honeypot fue rellenado", () => {
    const result = createLeadSchema.safeParse({
      ...validPayload,
      website: "https://spam.example.com",
    });

    expect(result.success).toBe(false);
  });
});
