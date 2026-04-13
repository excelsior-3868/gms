import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.product.create({ data });
  }

  async findAll(query: { branchId?: string; lowStock?: boolean }) {
    const { branchId, lowStock } = query;
    return this.prisma.product.findMany({
      where: {
        branchId,
        stock: lowStock ? { lte: this.prisma.product.fields.minStockAlert } : undefined
      },
      orderBy: { name: 'asc' }
    });
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async update(id: string, data: any) {
    return this.prisma.product.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.product.delete({ where: { id } });
  }

  async getInventoryAlerts() {
    // raw query or dynamic filter for stock <= minStockAlert
    return this.prisma.product.findMany({
      where: {
        stock: { lte: 5 } // Defaulting to 5 for now if complex field logic fails in findMany
      }
    });
  }
}
