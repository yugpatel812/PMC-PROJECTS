import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import { RegisterUserDto } from '../auth/dto/auth.dtos';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(registerDto: RegisterUserDto & { password: string }): Promise<User> {
    const newUser = this.usersRepository.create(registerDto);
    return this.usersRepository.save(newUser);
  }

  async findByEmail(email: string): Promise<User | null> {
    // Need to explicitly select password for validation since it's @Exclude'd
    return this.usersRepository
        .createQueryBuilder('user')
        .addSelect('user.password')
        .where('user.email = :email', { email })
        .getOne();
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
        throw new NotFoundException(`User with ID ${id} not found.`);
    }
    return user;
  }

  async findInterns(): Promise<User[]> {
    return this.usersRepository.find({ 
      where: { role: UserRole.INTERN },
      select: ['id', 'name', 'email'],
    });
  }
}