import type { UserProfile } from '../../domain/entities/UserProfile.js';
import type { UserProfileResponseDto } from '../dtos/UserProfileResponseDto.js';

export const toUserProfileResponseDto = (profile: UserProfile): UserProfileResponseDto => ({
  id: profile.id,
  email: profile.email,
  displayName: profile.displayName,
});
