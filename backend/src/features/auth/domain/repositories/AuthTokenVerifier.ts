import type { AuthUser } from '../entities/AuthUser.js';

export interface AuthTokenVerifier {
  verify(token: string): Promise<AuthUser>;
}
