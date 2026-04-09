import { httpClient } from '../../../shared/api/http-client';

export type UserProfileResponse = {
  id: string;
  email?: string;
  displayName?: string;
};

export const userApi = {
  async getMyProfile(): Promise<UserProfileResponse> {
    const response = await httpClient.request<UserProfileResponse>('/users/me', 'GET');
    if (!response.success || !response.data) {
      throw new Error(response.error?.message ?? 'Failed to load profile');
    }
    return response.data;
  },
};
