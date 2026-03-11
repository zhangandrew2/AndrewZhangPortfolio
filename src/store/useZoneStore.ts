import { create } from 'zustand';

export type ZoneId = 'hero' | 'projects' | 'skills' | 'experience' | 'contact';

interface ZoneState {
  activeZone: ZoneId;
  previousZone: ZoneId | null;
  isTransitioning: boolean;
  setActiveZone: (zone: ZoneId) => void;
  setTransitioning: (transitioning: boolean) => void;
}

export const useZoneStore = create<ZoneState>()((set) => ({
  activeZone: 'hero',
  previousZone: null,
  isTransitioning: false,
  setActiveZone: (zone) =>
    set((state) => ({
      previousZone: state.activeZone,
      activeZone: zone,
      isTransitioning: true,
    })),
  setTransitioning: (transitioning) =>
    set({ isTransitioning: transitioning }),
}));
