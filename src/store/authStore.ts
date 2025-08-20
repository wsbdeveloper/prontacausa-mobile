import { create } from 'zustand';
import { User, AuthResponse, LoginData, RegisterData } from '../types';
import { api, handleApiError, storeAuthTokens, clearAuthTokens, getAuthTokens } from '../lib/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
  clearError: () => void;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (data: LoginData) => {
    try {
      set({ isLoading: true, error: null });
      
      const response = await api.post<AuthResponse>('/auth/login', data);
      const { user, accessToken, refreshToken } = response.data;

      // Store tokens
      await storeAuthTokens(accessToken, refreshToken);

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = handleApiError(error);
      set({
        error: errorMessage,
        isLoading: false,
        isAuthenticated: false,
        user: null,
      });
      throw error;
    }
  },

  register: async (data: RegisterData) => {
    try {
      set({ isLoading: true, error: null });
      
      const response = await api.post<AuthResponse>('/auth/register', data);
      const { user, accessToken, refreshToken } = response.data;

      // Store tokens
      await storeAuthTokens(accessToken, refreshToken);

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = handleApiError(error);
      set({
        error: errorMessage,
        isLoading: false,
        isAuthenticated: false,
        user: null,
      });
      throw error;
    }
  },

  logout: async () => {
    await clearAuthTokens();
    set({
      user: null,
      isAuthenticated: false,
      error: null,
    });
  },

  updateProfile: (data: Partial<User>) => {
    const currentUser = get().user;
    if (currentUser) {
      set({
        user: { ...currentUser, ...data },
      });
    }
  },

  clearError: () => {
    set({ error: null });
  },

  checkAuth: async () => {
    try {
      const { accessToken } = await getAuthTokens();
      if (!accessToken) {
        set({ isAuthenticated: false, user: null });
        return;
      }

      const response = await api.get<{ user: User }>('/auth/profile');
      set({
        user: response.data.user,
        isAuthenticated: true,
      });
    } catch (error) {
      set({
        isAuthenticated: false,
        user: null,
      });
      await clearAuthTokens();
    }
  },
})); 