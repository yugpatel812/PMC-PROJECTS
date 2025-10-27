import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { UserRole } from '../../user/user.entity';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
  
    const request = context.switchToHttp().getRequest();
    const userRole = request.headers['x-user-role'] as UserRole; // Read role from header

    // Check if role header is present (Basic Auth Check)
    if (!userRole) {
        // We throw Forbidden because the AuthenticatedGuard should have run first.
        // If the role is missing, it's a security failure.
        throw new ForbiddenException('Access denied. Role information (X-User-Role) is missing.');
    }
    
    // --- CRITICAL STEP: Attach userRole to the request object for later use ---
    request.userRole = userRole; 

    // Always return true. Role enforcement must now happen manually in the Controller.
    return true;
  }
}
