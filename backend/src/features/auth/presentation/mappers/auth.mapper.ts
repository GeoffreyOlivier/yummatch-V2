import type { AuthUser } from '../../domain/entities/AuthUser.js';
import type { CurrentUserResponseDto } from '../dtos/CurrentUserResponseDto.js';

export const toCurrentUserResponseDto = (user: AuthUser): CurrentUserResponseDto => ({
  id: user.id,
  email: user.email,
  role: user.role,
});
