import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SalesService {
  constructor(private prisma: PrismaService) {}

  async processSale(dto: { productId: string; quantity: number; total: number }) {
    const { productId, quantity, total } = dto;

    return this.prisma.$transaction(async (tx) => {
      // 1. Check stock availability
      const product = await tx.product.findUnique({ where: { id: productId } });
      if (!product || product.stock < quantity) {
        throw new BadRequestException('Insufficient stock');
      }

      // 2. Record the sale
      const sale = await tx.sale.create({
        data: {
          productId,
          quantity,
          total
        }
      });

      // 3. Deduct stock
      await tx.product.update({
        where: { id: productId },
        data: {
          stock: { decrement: quantity }
        }
      });

      return sale;
    });
  }

  async getSalesReport() {
    return this.prisma.sale.findMany({
      take: 20,
      include: { product: { select: { name: true, category: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }
}
