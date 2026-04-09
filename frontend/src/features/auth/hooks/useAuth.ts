import { useSession } from '../../../shared/hooks/useSession';

export const useAuth = () => {
  const { session, isLoading } = useSession();

  return {
    isAuthenticated: Boolean(session),
    user: session?.user ?? null,
    isLoading,
  };
};
