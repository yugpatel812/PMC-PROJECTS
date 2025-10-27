import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { TimesheetModule } from './timesheet/timesheet.module';
import { InternModule } from './intern/intern.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig), 
    UserModule,
    AuthModule,
    TimesheetModule,
    InternModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}