import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Timesheet } from '../timesheet/timesheet.entity';

export enum UserRole {
  INTERN = 'Intern',
  MANAGER = 'Manager',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude() 
  password: string; 

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.INTERN,
  })
  role: UserRole;

  @OneToMany(() => Timesheet, timesheet => timesheet.intern)
  timesheets: Timesheet[];
}