import type { CanActivate, ExecutionContext} from "@nestjs/common";
import { ForbiddenException, Injectable } from "@nestjs/common";
import type { AuthenticatedRequest } from "./jwt-auth.guard";

@Injectable()
export class HostGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    if (!request.user || !["HOST", "ADMIN"].includes(request.user.role)) {
      throw new ForbiddenException("Host permissions required");
    }

    return true;
  }
}
