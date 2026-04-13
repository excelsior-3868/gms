import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('attendance')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('check-in')
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  checkIn(@Body('membershipId') membershipId: string) {
    return this.attendanceService.checkIn(membershipId);
  }

  @Get('today')
  @Roles(Role.ADMIN, Role.RECEPTIONIST, Role.TRAINER)
  getTodayAttendance() {
    return this.attendanceService.getTodayAttendance();
  }

  @Get('heatmap')
  getHeatmap(@Query('memberId') memberId?: string) {
    return this.attendanceService.getAttendanceHeatmap(memberId);
  }
}
