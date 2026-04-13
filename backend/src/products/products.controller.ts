import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('products')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  create(@Body() data: any) {
    return this.productsService.create(data);
  }

  @Get()
  findAll(
    @Query('branchId') branchId?: string,
    @Query('lowStock') lowStock?: string
  ) {
    return this.productsService.findAll({ 
      branchId, 
      lowStock: lowStock === 'true' 
    });
  }

  @Get('alerts')
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  getAlerts() {
    return this.productsService.getInventoryAlerts();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN)
  update(@Param('id') id: string, @Body() data: any) {
    return this.productsService.update(id, data);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
