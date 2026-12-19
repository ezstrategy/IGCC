import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}
  record(userId: string | null, action: string, target?: string, detail?: object) {
    return this.prisma.auditLog.create({ data: { userId, action, target, detail: detail as object | undefined } });
  }
}
