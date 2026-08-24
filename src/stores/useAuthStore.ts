import { create } from 'zustand';

import { API_BASE_URL } from '../lib/api';
import type { Member } from '../types/member';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  member: Member | null;
  status: AuthStatus;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  member: null,
  status: 'idle',
  fetchMe: async () => {
    set({ status: 'loading' });

    try {
      const response = await fetch(`${API_BASE_URL}/api/member/me`, {
        credentials: 'include',
      });

      if (!response.ok) {
        set({ member: null, status: 'unauthenticated' });
        return;
      }

      const { data: member } = (await response.json()) as { data: Member };
      set({ member, status: 'authenticated' });
    } catch {
      set({ member: null, status: 'unauthenticated' });
    }
  },
}));
