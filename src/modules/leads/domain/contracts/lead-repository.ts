import type { Lead, NewLeadData } from "@/modules/leads/domain/entities/lead";

export interface LeadRepository {
  create(data: NewLeadData): Promise<Lead>;
}
