// Path: time-logger-backend/src/config/database.config.ts
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from '../user/user.entity';
import { Timesheet } from '../timesheet/timesheet.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: '8jan2005', // CHANGE THIS
  database: 'mydb',
  entities: [User, Timesheet],
  synchronize: true,
};