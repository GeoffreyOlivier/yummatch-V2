import { useEffect, useState } from 'react';
import { useAuth } from '../../auth/hooks/useAuth';
import { userApi, type UserProfileResponse } from '../api/user-api';

export const UserProfilePage = (): JSX.Element => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfileResponse | null>(null);

  useEffect(() => {
    userApi
      .getMyProfile()
      .then((data) => setProfile(data))
      .catch(() => setProfile(null));
  }, []);

  return (
    <section>
      <h1>User profile</h1>
      <p>User id: {profile?.id ?? user?.id ?? 'N/A'}</p>
      <p>Email: {profile?.email ?? user?.email ?? 'N/A'}</p>
      <p>Display name: {profile?.displayName ?? 'N/A'}</p>
    </section>
  );
};
