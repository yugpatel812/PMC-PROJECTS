import { Module } from '@nestjs/common';
import { InternController } from './intern.controller';
import { UserModule } from '../user/user.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [UserModule, AuthModule],
  controllers: [InternController],
  providers: [],
})
export class InternModule {}