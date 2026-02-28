export type Theme = 'night' | 'minimal' | 'soft';

export type Mood = 1 | 2 | 3 | 4 | 5;

export interface Session {
  id: string;
  title: string;
  duration: number; // in minutes
  category: 'Calm' | 'Sleep' | 'Focus' | 'Anxiety' | 'AI Custom';
  content: string;
}

export interface SessionLog {
  id: string;
  date: string;
  duration: number;
  type: string;
  title: string;
  content: string; // The meditation script/content
  prompt?: string; // The AI prompt used
  thoughtDump?: string; // The content from the thought dump
  reflection: string;
  moodBefore: Mood;
  moodAfter: Mood;
}

export interface UserProgress {
  streak: number;
  lastMeditationDate: string | null;
  moodHistory: {
    date: string;
    before: Mood;
    after: Mood;
  }[];
  logs: SessionLog[];
}
