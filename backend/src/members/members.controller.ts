import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  Query, 
  UseGuards 
} from '@nestjs/common';
import { MembersService } from './members.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role, MemberStatus } from '@prisma/client';

@Controller('members')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post()
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  create(@Body() createMemberDto: any) {
    return this.membersService.create(createMemberDto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.RECEPTIONIST, Role.TRAINER)
  findAll(
    @Query('search') search?: string,
    @Query('status') status?: MemberStatus,
    @Query('branchId') branchId?: string,
  ) {
    return this.membersService.findAll({ search, status, branchId });
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.RECEPTIONIST, Role.TRAINER)
  findOne(@Param('id') id: string) {
    return this.membersService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  update(@Param('id') id: string, @Body() updateMemberDto: any) {
    return this.membersService.update(id, updateMemberDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.membersService.remove(id);
  }
}
