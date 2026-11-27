import { create } from "zustand";

export interface AuthUser {
  id: string;
  email?: string;
  role: "USER" | "VERIFIED_RESPONDER" | "ADMIN";
  trustScore: number;
  isVerified: boolean;
  isBanned?: boolean;
  createdAt?: string;
  _count?: {
    reports: number;
    votes: number;
    alertZones: number;
  };
  verifications?: {
    id: string;
    type: 'PHONE_OTP' | 'NID_DOCUMENT';
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    createdAt: string;
  }[];
}

interface AuthState {
  user: AuthUser | null;
  deviceId: string | null;
  isLoading: boolean;
  error: string | null;
  initAuth: () => Promise<AuthUser | null>;
  loginAdminWithPassword: (email: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  resetAnonymousIdentity: () => Promise<AuthUser | null>;
  refreshProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  deviceId: null,
  isLoading: false,
  error: null,

  initAuth: async () => {
    set({ user: null, deviceId: null, isLoading: false, error: null });
    return null;
  },

  loginAdminWithPassword: async () => {
    throw new Error("Frontend-only visual mode: authentication is disabled.");
  },

  refreshProfile: async () => {},

  logout: async () => {
    set({ user: null, deviceId: null, isLoading: false, error: null });
  },

  resetAnonymousIdentity: async () => null,
}));
