import type { AuthUser } from '../../domain/entities/AuthUser.js';

export class GetCurrentUserUseCase {
  execute(currentUser: AuthUser): AuthUser {
    return currentUser;
  }
}
