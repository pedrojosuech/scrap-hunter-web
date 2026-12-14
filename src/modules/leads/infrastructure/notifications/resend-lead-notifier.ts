import { Resend } from "resend";
import { LEAD_SERVICE_LABELS, type LeadServiceType } from "@/lib/validation/lead-schema";
import type { LeadNotifier } from "@/modules/leads/domain/contracts/lead-notifier";
import type { Lead } from "@/modules/leads/domain/entities/lead";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export class ResendLeadNotifier implements LeadNotifier {
  async notifyNewLead(lead: Lead): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.LEADS_NOTIFICATION_EMAIL?.trim() || "scraphunterve@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "Scrap Hunter Web <onboarding@resend.dev>";

    if (!apiKey) {
      if (process.env.NODE_ENV !== "test") {
        console.info(
          "[leads] RESEND_API_KEY no configurada; notificación omitida para solicitud recibida.",
        );
      }
      return;
    }

    const resend = new Resend(apiKey);
    const serviceLabel =
      LEAD_SERVICE_LABELS[lead.serviceType as LeadServiceType] ?? lead.serviceType;

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: lead.email,
      subject: `Nueva solicitud comercial: ${serviceLabel} — ${lead.fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0b2545; max-width: 600px;">
          <h2 style="margin-bottom: 12px;">Nueva solicitud desde la web de Scrap Hunter</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(lead.fullName)}</p>
          <p><strong>Correo:</strong> ${escapeHtml(lead.email)}</p>
          <p><strong>Teléfono / WhatsApp:</strong> ${escapeHtml(lead.phone)}</p>
          <p><strong>Empresa:</strong> ${escapeHtml(lead.company ?? "No especificada")}</p>
          <p><strong>Tipo de solicitud:</strong> ${escapeHtml(serviceLabel)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p><strong>Mensaje:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(lead.message)}</p>
        </div>
      `,
    });
  }
}
