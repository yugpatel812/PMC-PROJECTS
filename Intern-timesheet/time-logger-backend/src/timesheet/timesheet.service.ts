import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Timesheet } from './timesheet.entity';
import { CreateTimesheetDto, TimesheetFilterDto } from './dto/timesheet.dtos';
import { UserRole } from '../user/user.entity';

@Injectable()
export class TimesheetService {
  constructor(
    @InjectRepository(Timesheet)
    private timesheetRepository: Repository<Timesheet>,
  ) {}

  async logHours(internId: string, createDto: CreateTimesheetDto): Promise<Timesheet> {
    const timesheet = this.timesheetRepository.create({
      ...createDto,
      internId,
    });
    return this.timesheetRepository.save(timesheet);
  }

  async deleteTimesheet(timesheetId: string, userId: string, role: UserRole): Promise<void> {
    const timesheet = await this.timesheetRepository.findOne({ where: { id: timesheetId } });

    if (!timesheet) {
      throw new NotFoundException(`Timesheet with ID ${timesheetId} not found.`);
    }

    if (role === UserRole.INTERN && timesheet.internId !== userId) {
      throw new UnauthorizedException('You can only delete your own timesheets.');
    }

    const result = await this.timesheetRepository.delete(timesheetId);
    if (result.affected === 0) {
        throw new NotFoundException(`Timesheet with ID ${timesheetId} not found.`);
    }
  }

  async findAll(userId: string, userRole: UserRole, filters: TimesheetFilterDto): Promise<Timesheet[]> {
    const where: FindOptionsWhere<Timesheet> = {};
 console.log(`[TimesheetController] GET /timesheets hit by Role: ${userRole}`);
    if (userRole === UserRole.INTERN) {
      // INTERN: Filter strictly by the header ID
      where.internId = userId;
    } else if (userRole === UserRole.MANAGER) {
      // MANAGER: Apply optional URL filters
      if (filters.internId) { where.internId = filters.internId; }
      if (filters.date) { where.date = filters.date; }
    } else {
        return [];
    }
    
    // --- FINAL DEBUG LOG ---
    console.log(`[TimesheetService] Querying with Role: ${userRole}, Filter:`, where);
    // -----------------------

    return this.timesheetRepository.find({
      // We explicitly need the 'intern' relation for the frontend table display
      relations: ['intern'],
      where: where,
      order: { date: 'DESC' },
    });
  }
}
