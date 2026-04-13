import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { SalesService } from './sales.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('sales')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  processSale(@Body() dto: { productId: string; quantity: number; total: number }) {
    return this.salesService.processSale(dto);
  }

  @Get('report')
  @Roles(Role.ADMIN, Role.ACCOUNTANT)
  getSalesReport() {
    return this.salesService.getSalesReport();
  }
}
