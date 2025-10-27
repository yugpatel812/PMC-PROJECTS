import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { User } from '../user/user.entity';

@Entity()
export class Timesheet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  hours: number;

  @Column()
  internId: string;

  @ManyToOne(() => User, user => user.timesheets, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'internId' })
  intern: User;
}