import { create } from "zustand";
import { DangerIncident, type SafeZoneItem } from "@repo/shared";

export type { SafeZoneItem };

interface IncidentState {
  incidents: DangerIncident[];
  safeZones: SafeZoneItem[];
  isLoading: boolean;
  isUpdatingBounds: boolean;
  error: string | null;
  activeBounds: { minLat: number; maxLat: number; minLng: number; maxLng: number } | null;
  setIncidents: (incidents: DangerIncident[]) => void;
  addIncident: (incident: DangerIncident) => void;
  fetchAllIncidents: () => Promise<void>;
  fetchIncidentsInBounds: (bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number }) => Promise<void>;
  fetchSafeZones: () => Promise<void>;
  voteIncident: (reportId: string, voteType: 1 | -1) => Promise<{ upvotes: number; downvotes: number }>;
  addContextUpdate: (reportId: string, content: string) => Promise<any>;
  initSocketListeners: () => void;
}

export const useIncidentStore = create<IncidentState>((set) => ({
  incidents: [],
  safeZones: [],
  isLoading: false,
  isUpdatingBounds: false,
  error: null,
  activeBounds: null,

  setIncidents: (incidents) => set({ incidents }),

  addIncident: (incident) =>
    set((state) => ({
      incidents: [incident, ...state.incidents.filter((i) => i.id !== incident.id)],
    })),

  fetchAllIncidents: async () => {
    set({ isLoading: false, error: null });
  },

  fetchIncidentsInBounds: async (bounds) => {
    set({ isLoading: false, isUpdatingBounds: false, error: null, activeBounds: bounds });
  },

  fetchSafeZones: async () => {
    set({ safeZones: [] });
  },

  voteIncident: async () => ({ upvotes: 0, downvotes: 0 }),

  addContextUpdate: async () => null,

  initSocketListeners: () => {},
}));
