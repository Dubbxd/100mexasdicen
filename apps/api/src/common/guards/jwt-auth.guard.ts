import { Injectable, UnauthorizedException, type CanActivate, type ExecutionContext } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";

export type AuthenticatedRequest = {
  user?: {
    sub: string;
    email: string;
    role: "HOST" | "ADMIN";
  };
  headers: Record<string, string | string[] | undefined>;
};

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const rawHeader = request.headers.authorization;
    const authorization = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;

    if (!authorization?.startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing bearer token");
    }

    const token = authorization.slice("Bearer ".length);
    request.user = (await this.jwt.verifyAsync(token, {
      secret: this.config.get<string>("JWT_SECRET") ?? "change-me-in-production"
    })) as AuthenticatedRequest["user"];

    return true;
  }
}
