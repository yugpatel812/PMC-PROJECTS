import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { UserRole } from '../user/user.entity';
import { Roles } from '../auth/decorators/roles.decorator';
import { AuthenticatedGuard } from '../auth/guards/authenticated.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { instanceToPlain } from 'class-transformer';

@Controller('interns')
@UseGuards(AuthenticatedGuard, RolesGuard)
export class InternController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @Roles(UserRole.MANAGER)
  async findAllInterns() {
    const interns = await this.userService.findInterns();
    return instanceToPlain(interns); 
  }
}