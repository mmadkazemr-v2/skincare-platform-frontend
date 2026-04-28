import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface UIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  language: 'en' | 'fa' | 'ar';
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (language: 'en' | 'fa' | 'ar') => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set) => ({
        sidebarOpen: false,
        theme: 'light',
        language: 'fa',
        toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
        setTheme: (theme) => set({ theme }),
        setLanguage: (language) => set({ language }),
      }),
      {
        name: 'ui-storage',
      }
    )
  )
);

export interface AuthState {
  expert: { id: string; name: string; email: string } | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (expert: { id: string; name: string; email: string }, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        expert: null,
        token: null,
        isAuthenticated: false,
        login: (expert, token) => set({ expert, token, isAuthenticated: true }),
        logout: () => set({ expert: null, token: null, isAuthenticated: false }),
      }),
      {
        name: 'auth-storage',
      }
    )
  )
);
