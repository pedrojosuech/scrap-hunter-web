"use server";

import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { createLeadSchema } from "@/lib/validation/lead-schema";
import { CreateLeadUseCase } from "@/modules/leads/application/use-cases/create-lead";
import { ResendLeadNotifier } from "@/modules/leads/infrastructure/notifications/resend-lead-notifier";
import { PrismaLeadRepository } from "@/modules/leads/infrastructure/repositories/prisma-lead-repository";

export interface SubmitLeadActionState {
  success: boolean;
  message: string;
  fieldErrors?: Partial<
    Record<
      "fullName" | "email" | "phone" | "company" | "serviceType" | "message" | "acceptPrivacy",
      string
    >
  >;
}

async function resolveClientIp(): Promise<string> {
  const reqHeaders = await headers();
  const forwarded = reqHeaders.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return reqHeaders.get("x-real-ip")?.trim() || "local-client";
}

export async function submitLeadAction(rawInput: unknown): Promise<SubmitLeadActionState> {
  const parsed = createLeadSchema.safeParse(rawInput);

  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      message: "Revisa los campos marcados antes de enviar tu solicitud.",
      fieldErrors: {
        fullName: flattened.fullName?.[0],
        email: flattened.email?.[0],
        phone: flattened.phone?.[0],
        company: flattened.company?.[0],
        serviceType: flattened.serviceType?.[0],
        message: flattened.message?.[0],
        acceptPrivacy: flattened.acceptPrivacy?.[0],
      },
    };
  }

  // Honeypot anti-spam: devolver éxito silencioso sin persistir bots
  if (parsed.data.website && parsed.data.website.length > 0) {
    return {
      success: true,
      message: "Solicitud recibida correctamente. Nuestro equipo se comunicará contigo pronto.",
    };
  }

  const clientIp = await resolveClientIp();
  const rateLimit = checkRateLimit(`lead:${clientIp}`);
  if (!rateLimit.allowed) {
    return {
      success: false,
      message: `Has enviado varias solicitudes recientes. Intenta nuevamente en ${rateLimit.retryAfterSeconds} segundos o contáctanos por WhatsApp.`,
    };
  }

  try {
    const repository = new PrismaLeadRepository();
    const notifier = new ResendLeadNotifier();
    const useCase = new CreateLeadUseCase(repository, notifier);

    await useCase.execute({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company || null,
      serviceType: parsed.data.serviceType,
      message: parsed.data.message,
      source: "landing_contact_form",
    });

    return {
      success: true,
      message:
        "¡Gracias! Tu solicitud fue registrada correctamente. Nuestro equipo comercial en Coro se pondrá en contacto contigo a la brevedad.",
    };
  } catch (error) {
    console.error("[leads] Error al procesar submitLeadAction:", error);
    return {
      success: false,
      message:
        "No pudimos registrar tu solicitud en este momento. Por favor intenta de nuevo o escríbenos directamente por WhatsApp.",
    };
  }
}
