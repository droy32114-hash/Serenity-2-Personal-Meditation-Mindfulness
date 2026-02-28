import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateMeditation } from '../services/geminiService';
import { Session } from '../types';

interface AIJourneyGeneratorProps {
  onGenerated: (session: Session, prompt: string) => void;
  currentMood: string;
}

export default function AIJourneyGenerator({ onGenerated, currentMood }: AIJourneyGeneratorProps) {
  const [focus, setFocus] = useState('');
  const [duration, setDuration] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!focus.trim()) return;
    setLoading(true);
    try {
      const result = await generateMeditation(focus, currentMood, duration);
      const newSession: Session = {
        id: `ai-${Date.now()}`,
        title: result.title || 'AI Personalized Journey',
        duration,
        category: 'AI Custom',
        content: result.content || 'Take a deep breath...',
      };
      onGenerated(newSession, focus);
    } catch (error) {
      console.error('Failed to generate meditation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif italic flex items-center justify-center gap-4 tracking-wide">
          <Sparkles className="text-teal-500" />
          AI Personalized Journey
        </h2>
        <p className="text-xs opacity-40 uppercase tracking-[0.4em]">Crafted by Gemini for your current state</p>
      </div>

      <div className="glass rounded-[40px] p-10 space-y-10 shadow-2xl">
        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-[0.3em] opacity-40 ml-4">What's on your mind?</label>
          <input
            type="text"
            value={focus}
            onChange={(e) => setFocus(e.target.value)}
            placeholder="e.g., public speaking jitters, deep focus..."
            className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 focus:ring-2 focus:ring-teal-500/50 outline-none transition-all placeholder:opacity-10 text-lg font-serif italic"
          />
        </div>

        <div className="space-y-4">
          <label className="text-[10px] uppercase tracking-[0.3em] opacity-40 ml-4">Duration (minutes)</label>
          <div className="flex gap-4">
            {[2, 5, 10, 15].map(d => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`flex-1 py-4 rounded-2xl text-sm font-medium transition-all ${
                  duration === d ? 'bg-white text-black shadow-xl' : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {d}m
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !focus.trim()}
          className="w-full py-5 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 disabled:hover:bg-teal-600 rounded-3xl font-bold uppercase tracking-[0.4em] text-sm transition-all flex items-center justify-center gap-3 shadow-2xl shadow-teal-900/40"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles size={20} />
              <span>Generate Journey</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
