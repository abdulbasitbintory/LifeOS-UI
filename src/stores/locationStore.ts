import { create } from 'zustand';

export type LocationType = 'work' | 'home' | 'gym' | 'social' | 'spiritual';

export interface LocationEntry {
  location: LocationType;
  startTime: Date;
  endTime?: Date;
  durationMin: number;
}

interface LocationState {
  currentLocation: LocationType;
  currentLocationStart: Date;
  todaysLocations: LocationEntry[];
  locationBreakdown: Record<LocationType, number>;
}

const now = new Date();
const mockLocations: LocationEntry[] = [
  { location: 'home', startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 6, 0), endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 7, 30), durationMin: 90 },
  { location: 'gym', startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 7, 30), endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 30), durationMin: 60 },
  { location: 'work', startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 0), endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 30), durationMin: 210 },
  { location: 'social', startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 30), endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 13, 30), durationMin: 60 },
  { location: 'work', startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 13, 30), durationMin: 120 },
];

export const useLocationStore = create<LocationState>(() => ({
  currentLocation: 'work',
  currentLocationStart: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 13, 30),
  todaysLocations: mockLocations,
  locationBreakdown: { work: 330, home: 90, gym: 60, social: 60, spiritual: 0 },
}));
