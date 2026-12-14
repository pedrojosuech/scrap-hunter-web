import { z } from "zod";

export const LEAD_SERVICE_TYPES = [
  "venta_material",
  "compra_exportacion",
  "alianza_comercial",
  "consulta_general",
] as const;

export type LeadServiceType = (typeof LEAD_SERVICE_TYPES)[number];

export const LEAD_SERVICE_LABELS: Record<LeadServiceType, string> = {
  venta_material: "Venta de material no ferroso (Proveedor)",
  compra_exportacion: "Compra para exportación bajo contrato",
  alianza_comercial: "Alianza comercial / Visita técnica",
  consulta_general: "Consulta general",
};

export const createLeadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre completo (mínimo 2 caracteres).")
    .max(120, "El nombre no debe exceder 120 caracteres."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Ingresa un correo electrónico válido.")
    .max(160, "El correo no debe exceder 160 caracteres."),
  phone: z
    .string()
    .trim()
    .min(7, "Ingresa un número telefónico o WhatsApp válido.")
    .max(40, "El teléfono no debe exceder 40 caracteres.")
    .regex(
      /^[+\d\s().-]+$/,
      "El teléfono solo puede contener números, espacios y signos (+, -, paréntesis).",
    ),
  company: z
    .string()
    .trim()
    .max(120, "El nombre de la empresa no debe exceder 120 caracteres.")
    .optional()
    .or(z.literal("")),
  serviceType: z.enum(LEAD_SERVICE_TYPES, {
    errorMap: () => ({ message: "Selecciona un tipo de solicitud válido." }),
  }),
  message: z
    .string()
    .trim()
    .min(10, "Describe brevemente tu solicitud o material (mínimo 10 caracteres).")
    .max(2000, "El mensaje no debe exceder 2000 caracteres."),
  acceptPrivacy: z.literal(true, {
    errorMap: () => ({
      message: "Debes aceptar la política de privacidad para enviar tu solicitud.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot anti-spam
});

export type CreateLeadFormValues = z.infer<typeof createLeadSchema>;
