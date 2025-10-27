import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from '../user/user.module';

import { AuthenticatedGuard } from './guards/authenticated.guard';
import { RolesGuard } from './guards/roles.guard';

@Module({
  imports: [
    UserModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    AuthenticatedGuard, 
    RolesGuard,
  ],
  exports: [AuthenticatedGuard, RolesGuard],
})
export class AuthModule {}