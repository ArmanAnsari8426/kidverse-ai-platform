import { api } from './api';

export interface ApiUser {
  _id: string;
  name: string;
  email: string;
  role: 'kid' | 'parent' | 'teacher' | 'admin';
  avatar: string;
  country: string;
  soundEnabled: boolean;
  activeChildProfileId: string;
  childProfiles: Array<{
    _id: string;
    name: string;
    avatar: string;
    xp: number;
    stars: number;
    streak: number;
    age: number;
    screenTimeMinutes: number;
    savedStories: string[];
    unlockedLevels: Record<string, number>;
    badges: Array<{ badgeId: string; earned: boolean; date: string }>;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface AuthResponse {
  user: ApiUser;
  token: string;
}

export const authService = {
  async register(name: string, email: string, password: string, role: string, avatar?: string) {
    const res = await api.post<AuthResponse>('/auth/register', { name, email, password, role, avatar });
    api.setAuthToken(res.token);
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async login(email: string, password: string, role?: string) {
    const res = await api.post<AuthResponse>('/auth/login', { email, password, role });
    api.setAuthToken(res.token);
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async kidLogin(name: string, pin: string, avatar?: string) {
    const res = await api.post<AuthResponse>('/auth/kid-login', { name, pin, avatar });
    api.setAuthToken(res.token);
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async getMe() {
    const res = await api.get<{ user: ApiUser }>('/auth/me');
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async updateProfile(data: { name?: string; avatar?: string; country?: string; soundEnabled?: boolean }) {
    const res = await api.put<{ user: ApiUser }>('/auth/profile', data);
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async addChildProfile(name: string, avatar: string, age: number) {
    const res = await api.post<{ user: ApiUser }>('/auth/child-profile', { name, avatar, age });
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async updateChildProfile(profileId: string, data: Record<string, unknown>) {
    const res = await api.put<{ user: ApiUser }>(`/auth/child-profile/${profileId}`, data);
    window.localStorage.setItem('kidverse-ai:auth-user', JSON.stringify(res.user));
    return res.user;
  },

  async resetPassword(email: string) {
    return api.post<{ message: string }>('/auth/reset-password', { email });
  },

  logout() {
    api.clearAuth();
    window.localStorage.removeItem('kidverse-ai:auth-user');
  },

  getStoredUser(): ApiUser | null {
    try {
      const raw = window.localStorage.getItem('kidverse-ai:auth-user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  getStoredToken(): string | null {
    return window.localStorage.getItem('kidverse-ai:auth-token');
  },
};
