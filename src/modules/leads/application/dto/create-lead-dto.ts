export interface CreateLeadInput {
  fullName: string;
  email: string;
  phone: string;
  company?: string | null;
  serviceType: string;
  message: string;
  source?: string;
}

export interface CreateLeadOutput {
  leadId: string;
  createdAt: Date;
}
