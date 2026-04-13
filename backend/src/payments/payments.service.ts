import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaymentMethod, PaymentStatus, MemberStatus } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async processPayment(dto: any) {
    const { memberId, packageId, amount, method, discount } = dto;

    // 1. Get Package details for duration
    const gymPackage = await this.prisma.package.findUnique({
      where: { id: packageId },
    });

    if (!gymPackage) {
      throw new BadRequestException('Package not found');
    }

    return this.prisma.$transaction(async (tx) => {
      // 2. Create Payment Record
      const invoiceNumber = `INV-${Date.now()}`;
      const payment = await tx.payment.create({
        data: {
          memberId,
          amount,
          discount,
          method: method as PaymentMethod,
          status: PaymentStatus.PAID,
          invoiceNumber,
        },
      });

      // 3. Create/Update Membership duration
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + gymPackage.duration);

      await tx.memberMembership.create({
        data: {
          memberId,
          packageId,
          startDate,
          endDate,
          isActive: true,
        },
      });

      // 4. Update Member Status to ACTIVE
      await tx.member.update({
        where: { id: memberId },
        data: { status: MemberStatus.ACTIVE },
      });

      return { payment, invoiceNumber };
    });
  }

  async getFinanceSummary() {
    const totalRevenue = await this.prisma.payment.aggregate({
      _sum: { amount: true },
    });

    const recentPayments = await this.prisma.payment.findMany({
      take: 10,
      include: { member: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });

    return {
      totalRevenue: totalRevenue._sum.amount || 0,
      recentPayments,
    };
  }

  async findAll(query: { memberId?: string }) {
    return this.prisma.payment.findMany({
      where: { memberId: query.memberId },
      include: { member: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
