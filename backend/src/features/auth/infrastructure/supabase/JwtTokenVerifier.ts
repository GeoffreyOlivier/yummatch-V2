import { jwtVerify } from 'jose';
import { StatusCodes } from 'http-status-codes';
import { env } from '../../../../config/env.js';
import { AppError } from '../../../../shared/domain/errors/AppError.js';
import type { AuthUser } from '../../domain/entities/AuthUser.js';
import type { AuthTokenVerifier } from '../../domain/repositories/AuthTokenVerifier.js';

type SupabaseJwtPayload = {
  sub: string;
  email?: string;
  role?: string;
};

export class JwtTokenVerifier implements AuthTokenVerifier {
  async verify(token: string): Promise<AuthUser> {
    try {
      const secret = new TextEncoder().encode(env.SUPABASE_JWT_SECRET);
      const { payload } = await jwtVerify(token, secret, {
        issuer: `${env.SUPABASE_URL}/auth/v1`,
      });

      const typedPayload = payload as SupabaseJwtPayload;

      return {
        id: typedPayload.sub,
        email: typedPayload.email,
        role: typedPayload.role ?? 'authenticated',
      };
    } catch {
      throw new AppError('Invalid or expired token', StatusCodes.UNAUTHORIZED);
    }
  }
}
