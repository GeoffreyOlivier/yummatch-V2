import type { Session } from '@supabase/supabase-js';
import React, { createContext, useEffect, useMemo, useState } from 'react';
import { supabaseClient } from '../../shared/api/supabase-client';

type AuthContextValue = {
  session: Session | null;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextValue>({
  session: null,
  isLoading: true,
});

type Props = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: Props): JSX.Element => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabaseClient.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabaseClient.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const value = useMemo(() => ({ session, isLoading }), [session, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
