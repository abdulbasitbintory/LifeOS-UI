import { create } from 'zustand';

export interface FlowSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  durationMin: number;
  depthScore: number;
  interruptions: number;
}

interface FlowState {
  isInFlow: boolean;
  currentSessionStart: Date | null;
  timeToFlowMin: number;
  deepWorkStreak: number;
  todaysSessions: FlowSession[];
  focusHeatmap: number[]; // 24 hours, 0-100
  startFlow: () => void;
  stopFlow: () => void;
}

const mockSessions: FlowSession[] = [
  { id: '1', startTime: new Date(2026, 1, 15, 9, 0), endTime: new Date(2026, 1, 15, 10, 45), durationMin: 105, depthScore: 92, interruptions: 1 },
  { id: '2', startTime: new Date(2026, 1, 15, 11, 30), endTime: new Date(2026, 1, 15, 12, 15), durationMin: 45, depthScore: 78, interruptions: 3 },
  { id: '3', startTime: new Date(2026, 1, 15, 14, 0), endTime: new Date(2026, 1, 15, 15, 30), durationMin: 90, depthScore: 88, interruptions: 0 },
];

const mockHeatmap = [
  5, 3, 2, 1, 1, 5, 15, 35, 72, 92, 85, 65, 40, 55, 78, 88, 70, 45, 30, 20, 15, 10, 8, 5,
];

export const useFlowStore = create<FlowState>((set, get) => ({
  isInFlow: false,
  currentSessionStart: null,
  timeToFlowMin: 12,
  deepWorkStreak: 5,
  todaysSessions: mockSessions,
  focusHeatmap: mockHeatmap,
  startFlow: () => set({ isInFlow: true, currentSessionStart: new Date() }),
  stopFlow: () => {
    const start = get().currentSessionStart;
    if (start) {
      const dur = Math.round((Date.now() - start.getTime()) / 60000);
      const session: FlowSession = {
        id: Date.now().toString(),
        startTime: start,
        endTime: new Date(),
        durationMin: dur,
        depthScore: Math.floor(Math.random() * 30) + 70,
        interruptions: Math.floor(Math.random() * 3),
      };
      set(s => ({
        isInFlow: false,
        currentSessionStart: null,
        todaysSessions: [...s.todaysSessions, session],
        deepWorkStreak: s.deepWorkStreak + 1,
      }));
    }
  },
}));
