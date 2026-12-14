export type LeadStatus = "NEW";

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  serviceType: string;
  message: string;
  source: string;
  status: LeadStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface NewLeadData {
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  serviceType: string;
  message: string;
  source: string;
}
