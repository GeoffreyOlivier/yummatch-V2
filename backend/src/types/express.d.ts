import type { AuthUser } from '../features/auth/domain/entities/AuthUser.js';

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export {};
