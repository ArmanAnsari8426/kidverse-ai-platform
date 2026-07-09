import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService, type ApiUser } from '../services/authService';

export type UserRole = 'kid' | 'parent' | 'teacher' | 'admin';

interface AuthContextType {
  user: ApiUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  signIn: (email: string, password: string, role?: UserRole) => Promise<ApiUser>;
  signUp: (name: string, email: string, password: string, role: UserRole) => Promise<ApiUser>;
  kidLogin: (name: string, pin: string, avatar?: string) => Promise<ApiUser>;
  adminLogin: (email: string, password: string) => Promise<ApiUser>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  hasRole: (roles: UserRole[]) => boolean;
  updateProfile: (data: { name?: string; avatar?: string; country?: string; soundEnabled?: boolean }) => Promise<void>;
  addChildProfile: (name: string, avatar: string, age: number) => Promise<void>;
  updateChildProfile: (profileId: string, data: Record<string, unknown>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<ApiUser | null>(() => authService.getStoredUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = authService.getStoredToken();
      if (token) {
        try {
          const freshUser = await authService.getMe();
          setUser(freshUser);
        } catch {
          authService.logout();
          setUser(null);
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const signIn = async (email: string, password: string, role?: UserRole) => {
    const u = await authService.login(email, password, role);
    setUser(u);
    return u;
  };

  const signUp = async (name: string, email: string, password: string, role: UserRole) => {
    const u = await authService.register(name, email, password, role);
    setUser(u);
    return u;
  };

  const kidLogin = async (name: string, pin: string, avatar?: string) => {
    const u = await authService.kidLogin(name, pin, avatar);
    setUser(u);
    return u;
  };

  const adminLogin = async (email: string, password: string) => {
    const u = await authService.login(email, password, 'admin');
    setUser(u);
    return u;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const freshUser = await authService.getMe();
      setUser(freshUser);
    } catch {
      // silent
    }
  };

  const resetPassword = async (email: string) => {
    await authService.resetPassword(email);
  };

  const updateProfile = async (data: { name?: string; avatar?: string; country?: string; soundEnabled?: boolean }) => {
    const u = await authService.updateProfile(data);
    setUser(u);
  };

  const addChildProfile = async (name: string, avatar: string, age: number) => {
    const u = await authService.addChildProfile(name, avatar, age);
    setUser(u);
  };

  const updateChildProfile = async (profileId: string, data: Record<string, unknown>) => {
    const u = await authService.updateChildProfile(profileId, data);
    setUser(u);
  };

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      signIn,
      signUp,
      kidLogin,
      adminLogin,
      logout,
      refreshUser,
      resetPassword,
      hasRole: (roles: UserRole[]) => Boolean(user && roles.includes(user.role)),
      updateProfile,
      addChildProfile,
      updateChildProfile,
    }),
    [user, loading]
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f0f7ff] flex flex-col items-center justify-center gap-4">
        <div className="text-6xl animate-bounce">🚀</div>
        <div className="text-xl font-black text-slate-800 font-['Fredoka']">Loading KidVerse AI...</div>
        <div className="w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="w-3/4 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
