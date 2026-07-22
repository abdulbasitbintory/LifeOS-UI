import { create } from 'zustand';

export type ThoughtCategory = 'idea' | 'task' | 'worry' | 'note';

export interface Thought {
  id: string;
  text: string;
  category: ThoughtCategory;
  priority: number; // 1-5
  createdAt: Date;
  decayMinutes: number;
}

interface MentalInboxState {
  thoughts: Thought[];
  addThought: (text: string, category: ThoughtCategory, priority: number) => void;
  removeThought: (id: string) => void;
  updatePriority: (id: string, priority: number) => void;
}

const mockThoughts: Thought[] = [
  { id: '1', text: 'Refactor auth module for better token refresh', category: 'task', priority: 4, createdAt: new Date(Date.now() - 3600000), decayMinutes: 120 },
  { id: '2', text: 'What if we built a habit-stacking feature?', category: 'idea', priority: 3, createdAt: new Date(Date.now() - 7200000), decayMinutes: 180 },
  { id: '3', text: 'Upcoming deadline for Q1 report', category: 'worry', priority: 5, createdAt: new Date(Date.now() - 1800000), decayMinutes: 60 },
  { id: '4', text: 'Try using WebSockets for real-time sync', category: 'note', priority: 2, createdAt: new Date(Date.now() - 5400000), decayMinutes: 240 },
  { id: '5', text: 'Meditation session helped morning focus', category: 'note', priority: 1, createdAt: new Date(Date.now() - 9000000), decayMinutes: 300 },
];

export const useMentalInboxStore = create<MentalInboxState>((set) => ({
  thoughts: mockThoughts,
  addThought: (text, category, priority) => set(s => ({
    thoughts: [...s.thoughts, {
      id: Date.now().toString(),
      text,
      category,
      priority,
      createdAt: new Date(),
      decayMinutes: priority * 60,
    }],
  })),
  removeThought: (id) => set(s => ({ thoughts: s.thoughts.filter(t => t.id !== id) })),
  updatePriority: (id, priority) => set(s => ({
    thoughts: s.thoughts.map(t => t.id === id ? { ...t, priority } : t),
  })),
}));
