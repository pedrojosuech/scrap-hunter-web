import type { Lead } from "@/modules/leads/domain/entities/lead";

export interface LeadNotifier {
  notifyNewLead(lead: Lead): Promise<void>;
}
