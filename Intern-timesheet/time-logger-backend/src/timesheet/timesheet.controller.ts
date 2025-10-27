import {
  Controller, Post, Body, Req, UseGuards, Get, Query, Param, Delete, HttpStatus,
} from '@nestjs/common';
import { TimesheetService } from './timesheet.service';
import { CreateTimesheetDto, TimesheetFilterDto } from './dto/timesheet.dtos';
import { AuthenticatedGuard } from '../auth/guards/authenticated.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../user/user.entity';
import { Roles } from '../auth/decorators/roles.decorator';
import { instanceToPlain } from 'class-transformer';

@Controller('timesheets')
@UseGuards(AuthenticatedGuard, RolesGuard)
export class TimesheetController {
  constructor(private readonly timesheetService: TimesheetService) {}

  @Post()
  @Roles(UserRole.INTERN)
  async logHours(@Req() req, @Body() createDto: CreateTimesheetDto) {
    const internId = req.userId; // Set by AuthenticatedGuard
    const timesheet = await this.timesheetService.logHours(internId, createDto);
    return instanceToPlain(timesheet);
  }

  @Get()
  async findAll(@Req() req, @Query() filters: TimesheetFilterDto) {
    const timesheets = await this.timesheetService.findAll(
        req.userId, 
        req.userRole, // Set by RolesGuard
        filters
    );
    return instanceToPlain(timesheets);
  }

  @Delete(':id')
  async delete(@Req() req, @Param('id') id: string) {
    await this.timesheetService.deleteTimesheet(id,req.userId, req.userRole);
    
    return { statusCode: HttpStatus.NO_CONTENT, message: 'Timesheet successfully deleted.' };
  }
}