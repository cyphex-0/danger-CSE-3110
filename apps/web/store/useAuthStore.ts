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
    type: "PHONE_OTP" | "NID_DOCUMENT";
    status: "PENDING" | "APPROVED" | "REJECTED";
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

const ADMIN_SESSION_KEY = "dz_admin_session";

function getConfiguredAdminCredentials() {
  const email =
    (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@safetymap.bd").trim();
  const password = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "Admin123";
  return { email, password };
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  deviceId: null,
  isLoading: false,
  error: null,

  initAuth: async () => {
    if (typeof window !== "undefined") {
      try {
        const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AuthUser;
          if (parsed && parsed.role === "ADMIN") {
            set({ user: parsed, deviceId: null, isLoading: false, error: null });
            return parsed;
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }
    set({ user: null, deviceId: null, isLoading: false, error: null });
    return null;
  },

  loginAdminWithPassword: async (email: string, password: string) => {
    const configured = getConfiguredAdminCredentials();
    if (
      email.trim().toLowerCase() !== configured.email.toLowerCase() ||
      password !== configured.password
    ) {
      throw new Error("Invalid administrator email or password.");
    }

    const adminUser: AuthUser = {
      id: "admin-local",
      email: configured.email,
      role: "ADMIN",
      trustScore: 100,
      isVerified: true,
    };

    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
      } catch {
        // Ignore storage write errors
      }
    }

    set({ user: adminUser, isLoading: false, error: null });
    return adminUser;
  },

  refreshProfile: async () => {},

  logout: async () => {
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    set({ user: null, deviceId: null, isLoading: false, error: null });
  },

  resetAnonymousIdentity: async () => null,
}));
