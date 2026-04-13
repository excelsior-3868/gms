import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('payments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  processPayment(@Body() dto: any) {
    return this.paymentsService.processPayment(dto);
  }

  @Get('summary')
  @Roles(Role.ADMIN, Role.ACCOUNTANT)
  getFinanceSummary() {
    return this.paymentsService.getFinanceSummary();
  }

  @Get()
  @Roles(Role.ADMIN, Role.ACCOUNTANT, Role.RECEPTIONIST)
  findAll(@Query('memberId') memberId?: string) {
    return this.paymentsService.findAll({ memberId });
  }
}
