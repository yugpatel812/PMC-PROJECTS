import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { UserRole } from '../../user/user.entity';
import { Expose } from 'class-transformer';

export class RegisterUserDto {
  @IsString() @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString() @MinLength(6)
  password: string;

  @IsNotEmpty() @IsString()
  role: UserRole; 
}

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString() @MinLength(6)
  password: string;
}

export class UserResponseDto {
    @Expose() id: string;
    @Expose() name: string;
    @Expose() email: string;
    @Expose() role: UserRole;
}