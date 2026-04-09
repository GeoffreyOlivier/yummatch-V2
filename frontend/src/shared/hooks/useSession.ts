import { useContext } from 'react';
import { AuthContext } from '../../app/providers/AuthProvider';

export const useSession = () => {
  return useContext(AuthContext);
};
