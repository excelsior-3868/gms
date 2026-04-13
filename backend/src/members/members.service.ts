import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MemberStatus } from '@prisma/client';

@Injectable()
export class MembersService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    // Check if membershipId or phone already exists
    const existing = await this.prisma.member.findFirst({
      where: {
        OR: [
          { membershipId: data.membershipId },
          { phone: data.phone }
        ]
      }
    });

    if (existing) {
      throw new ConflictException('Member with this ID or Phone already exists');
    }

    return this.prisma.member.create({
      data: {
        ...data,
        status: data.status || MemberStatus.ACTIVE,
      },
    });
  }

  async findAll(query: { search?: string; status?: MemberStatus; branchId?: string }) {
    const { search, status, branchId } = query;

    return this.prisma.member.findMany({
      where: {
        branchId,
        status,
        OR: search ? [
          { name: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search } },
          { membershipId: { contains: search } }
        ] : undefined,
      },
      include: {
        branch: { select: { name: true } },
        trainer: { select: { name: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findOne(id: string) {
    const member = await this.prisma.member.findUnique({
      where: { id },
      include: {
        memberships: { include: { package: true } },
        payments: true,
        attendance: { take: 10, orderBy: { checkIn: 'desc' } },
        trainer: { select: { name: true, email: true } }
      }
    });

    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }

    return member;
  }

  async update(id: string, data: any) {
    return this.prisma.member.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.member.delete({
      where: { id },
    });
  }
}
