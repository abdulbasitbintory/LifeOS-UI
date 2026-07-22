import { create } from 'zustand';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

const MOCK_USERS: User[] = [
  { id: '1', name: 'Abdul Basit', email: 'abdulbasitnotmain@gmail.com', role: 'admin', avatar: 'AB' },
  { id: '2', name: 'Abdul Basit2', email: 'abdulsmainacc@gmail.com', role: 'user', avatar: 'AB2' },
];

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  login: (email: string, _password: string) => {
    const found = MOCK_USERS.find(u => u.email === email);
    if (found) {
      set({ user: found, isAuthenticated: true });
      return true;
    }
    // Default to first user for any login
    set({ user: MOCK_USERS[0], isAuthenticated: true });
    return true;
  },
  logout: () => set({ user: null, isAuthenticated: false }),
  switchRole: (role) => {
    const current = get().user;
    if (current) {
      const target = MOCK_USERS.find(u => u.role === role) || { ...current, role };
      set({ user: target });
    }
  },
}));
