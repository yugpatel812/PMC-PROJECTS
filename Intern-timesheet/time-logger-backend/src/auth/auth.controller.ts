import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto, LoginDto } from './dto/auth.dtos';
import { instanceToPlain } from 'class-transformer';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterUserDto) {
    const user = await this.authService.register(registerDto);
    return instanceToPlain(user); 
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    if (!user) {
        throw new UnauthorizedException('Invalid email or password.');
    }
    // Frontend receives ID and Role and must use them in subsequent requests via headers
    return instanceToPlain(user); 
  }
}