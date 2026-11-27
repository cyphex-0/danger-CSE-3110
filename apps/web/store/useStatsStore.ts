import { create } from "zustand";

export interface PlatformStats {
  totalReports: number;
  activeReports: number;
  resolvedReports: number;
  criticalThreats: number;
  totalCitizens: number;
  verifiedCitizens: number;
  safeHavens: number;
  totalVotes: number;
  lastActiveAt: string;
  timestamp: string;
}

interface StatsState {
  stats: PlatformStats | null;
  isLoading: boolean;
  error: string | null;
  fetchStats: () => Promise<void>;
  initStatsListener: () => void;
}

export const useStatsStore = create<StatsState>((set) => ({
  stats: null,
  isLoading: false,
  error: null,

  fetchStats: async () => {
    set({ stats: null, isLoading: false, error: null });
  },

  initStatsListener: () => {},
}));
