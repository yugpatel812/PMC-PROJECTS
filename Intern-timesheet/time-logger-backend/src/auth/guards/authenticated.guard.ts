import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    
    // Checks for the ID provided by the frontend in the custom header
    const userId = request.headers['x-user-id'] as string; 
    
    if (!userId) {
        throw new UnauthorizedException('Authentication required. Missing X-User-Id header.');
    }
    
    // Attach the user ID to the request for controller access
    request.userId = userId;

    return true; 
  }
}