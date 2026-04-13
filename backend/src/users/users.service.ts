import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll(role?: Role) {
    return this.prisma.user.findMany({
      where: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        branch: { select: { name: true } },
        _count: {
          select: { assignedMembers: true }
        }
      }
    });
  }

  async getTrainers() {
    return this.prisma.user.findMany({
      where: { role: Role.TRAINER },
      include: {
        _count: { select: { assignedMembers: true } }
      }
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { branch: true, assignedMembers: { take: 10 } }
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, data: any) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: { id: true, name: true, email: true, role: true }
    });
  }
}
