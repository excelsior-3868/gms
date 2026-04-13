import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MemberStatus } from '@prisma/client';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async checkIn(membershipId: string) {
    // 1. Find Member by Barcode/QR ID
    const member = await this.prisma.member.findUnique({
      where: { membershipId },
    });

    if (!member) {
      throw new BadRequestException('Invalid Member ID');
    }

    // 2. Security Check: Only ACTIVE members can check in
    if (member.status !== MemberStatus.ACTIVE) {
      throw new ForbiddenException(`Access Denied: Membership is ${member.status}`);
    }

    // 3. Prevent duplicate check-in within a short window (e.g., 5 mins) or today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingCheckIn = await this.prisma.attendance.findFirst({
      where: {
        memberId: member.id,
        date: { gte: today },
      },
    });

    // We allow multiple check-ins per day for multi-session gyms, 
    // but we log each one as a new entry.
    
    return this.prisma.attendance.create({
      data: {
        memberId: member.id,
        date: new Date(),
        checkIn: new Date(),
      },
      include: {
        member: { select: { name: true, photoUrl: true, status: true } }
      }
    });
  }

  async getTodayAttendance() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.prisma.attendance.findMany({
      where: {
        date: { gte: today },
      },
      include: {
        member: { select: { name: true, membershipId: true, photoUrl: true } }
      },
      orderBy: { checkIn: 'desc' }
    });
  }

  async getAttendanceHeatmap(memberId?: string) {
    // Aggregates count of check-ins per day for the last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const attendances = await this.prisma.attendance.findMany({
      where: {
        memberId,
        date: { gte: sixMonthsAgo }
      },
      select: { date: true }
    });

    // Formats data for the GitHub-style heatmap
    const heatmapData: Record<string, number> = {};
    attendances.forEach(a => {
      const dateKey = a.date.toISOString().split('T')[0];
      heatmapData[dateKey] = (heatmapData[dateKey] || 0) + 1;
    });

    return heatmapData;
  }
}
