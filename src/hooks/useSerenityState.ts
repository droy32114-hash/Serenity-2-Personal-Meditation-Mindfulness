import { useState, useEffect, useCallback } from 'react';
import { Theme, UserProgress, Mood, SessionLog } from '../types';

export function useSerenityState() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('serenity-theme');
    return (saved as Theme) || 'night';
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('serenity-progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          streak: parsed.streak || 0,
          lastMeditationDate: parsed.lastMeditationDate || null,
          moodHistory: parsed.moodHistory || [],
          logs: parsed.logs || []
        };
      } catch (e) {
        console.error('Failed to parse serenity-progress', e);
      }
    }
    return {
      streak: 0,
      lastMeditationDate: null,
      moodHistory: [],
      logs: []
    };
  });

  // Persist theme
  useEffect(() => {
    localStorage.setItem('serenity-theme', theme);
  }, [theme]);

  // Persist progress whenever it changes
  useEffect(() => {
    localStorage.setItem('serenity-progress', JSON.stringify(progress));
  }, [progress]);

  // Check if streak is broken on mount and periodically
  const validateStreak = useCallback(() => {
    setProgress(prev => {
      if (!prev.lastMeditationDate) return prev;

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const lastDate = new Date(prev.lastMeditationDate);
      lastDate.setHours(0, 0, 0, 0);

      const diffTime = Math.abs(today.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // If more than 1 day has passed since last meditation, streak is broken
      if (diffDays > 1) {
        return { ...prev, streak: 0 };
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    validateStreak();
    // Also check every hour in case the app is left open overnight
    const interval = setInterval(validateStreak, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, [validateStreak]);

  const addSessionLog = (log: Omit<SessionLog, 'id' | 'date'>) => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const fullDate = now.toISOString();
    const id = Math.random().toString(36).substring(2, 9);
    
    const newLog: SessionLog = {
      ...log,
      id,
      date: fullDate
    };

    setProgress(prev => {
      let newStreak = prev.streak;
      const lastDateStr = prev.lastMeditationDate;
      
      if (!lastDateStr) {
        // First time ever
        newStreak = 1;
      } else if (lastDateStr !== todayStr) {
        const lastDate = new Date(lastDateStr);
        lastDate.setHours(0, 0, 0, 0);
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        yesterday.setHours(0, 0, 0, 0);
        
        if (lastDate.getTime() === yesterday.getTime()) {
          // Meditated yesterday, increment
          newStreak += 1;
        } else {
          // Missed a day or more, reset to 1
          newStreak = 1;
        }
      }
      // If lastDateStr === todayStr, streak stays the same (already meditated today)

      return {
        ...prev,
        streak: newStreak,
        lastMeditationDate: todayStr,
        moodHistory: [...prev.moodHistory, { date: todayStr, before: log.moodBefore, after: log.moodAfter }],
        logs: [newLog, ...prev.logs]
      };
    });
  };

  return { theme, setTheme, progress, addSessionLog };
}
