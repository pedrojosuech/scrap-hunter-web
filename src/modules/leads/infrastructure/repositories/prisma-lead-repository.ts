import { prisma } from "@/lib/database/prisma";
import type { LeadRepository } from "@/modules/leads/domain/contracts/lead-repository";
import type { Lead, NewLeadData } from "@/modules/leads/domain/entities/lead";

export class PrismaLeadRepository implements LeadRepository {
  async create(data: NewLeadData): Promise<Lead> {
    const record = await prisma.lead.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.company,
        serviceType: data.serviceType,
        message: data.message,
        source: data.source,
        status: "NEW",
      },
    });

    return {
      id: record.id,
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      company: record.company,
      serviceType: record.serviceType,
      message: record.message,
      source: record.source,
      status: record.status,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
