import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BranchesService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.branch.create({ data });
  }

  async findAll() {
    return this.prisma.branch.findMany({
      include: {
        _count: {
          select: { members: true, users: true }
        }
      }
    });
  }

  async findOne(id: string) {
    const branch = await this.prisma.branch.findUnique({
      where: { id },
      include: {
        members: { take: 10, orderBy: { createdAt: 'desc' } },
        users: { select: { name: true, role: true } }
      }
    });
    if (!branch) throw new NotFoundException('Branch not found');
    return branch;
  }

  async update(id: string, data: any) {
    return this.prisma.branch.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.branch.delete({ where: { id } });
  }
}
