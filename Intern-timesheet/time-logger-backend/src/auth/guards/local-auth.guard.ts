import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {
  handleRequest(err, user, info, context, status) {
    if (err || !user) {
      // Throwing this ensures the Global Exception Filter formats the response
      throw err || new UnauthorizedException('Invalid email or password.');
    }
    return user;
  }
}