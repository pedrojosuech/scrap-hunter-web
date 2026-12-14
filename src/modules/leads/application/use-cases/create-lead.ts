import type { LeadNotifier } from "@/modules/leads/domain/contracts/lead-notifier";
import type { LeadRepository } from "@/modules/leads/domain/contracts/lead-repository";
import type {
  CreateLeadInput,
  CreateLeadOutput,
} from "@/modules/leads/application/dto/create-lead-dto";

export class CreateLeadUseCase {
  constructor(
    private readonly leadRepository: LeadRepository,
    private readonly leadNotifier: LeadNotifier,
  ) {}

  async execute(input: CreateLeadInput): Promise<CreateLeadOutput> {
    const normalizedCompany =
      input.company && input.company.trim().length > 0 ? input.company.trim() : null;

    const lead = await this.leadRepository.create({
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      company: normalizedCompany,
      serviceType: input.serviceType,
      message: input.message.trim(),
      source: input.source ?? "landing_contact_form",
    });

    // La falla en notificación por correo no debe invalidar la persistencia del lead
    try {
      await this.leadNotifier.notifyNewLead(lead);
    } catch (error) {
      console.error("[leads] Error enviando notificación de lead:", error);
    }

    return {
      leadId: lead.id,
      createdAt: lead.createdAt,
    };
  }
}
