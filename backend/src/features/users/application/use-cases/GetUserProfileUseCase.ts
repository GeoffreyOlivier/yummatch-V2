import type { AuthUser } from '../../../auth/domain/entities/AuthUser.js';
import type { UserProfile } from '../../domain/entities/UserProfile.js';

export class GetUserProfileUseCase {
  async execute(authUser: AuthUser): Promise<UserProfile> {
    // Placeholder for user repository integration.
    return {
      id: authUser.id,
      email: authUser.email,
      displayName: 'Profile setup pending',
    };
  }
}
