import { supabaseClient } from '../../../shared/api/supabase-client';

export const authApi = {
  async signInWithPassword(email: string, password: string): Promise<void> {
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      throw error;
    }
  },
  async signOut(): Promise<void> {
    await supabaseClient.auth.signOut();
  },
};
