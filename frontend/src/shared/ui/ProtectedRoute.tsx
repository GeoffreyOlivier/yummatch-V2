import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useSession } from '../hooks/useSession';

type Props = {
  children: ReactNode;
};

export const ProtectedRoute = ({ children }: Props): JSX.Element => {
  const { session, isLoading } = useSession();

  if (isLoading) {
    return <p>Loading session...</p>;
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
