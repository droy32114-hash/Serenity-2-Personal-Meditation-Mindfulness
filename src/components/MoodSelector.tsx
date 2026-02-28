import { motion } from 'motion/react';
import { Mood } from '../types';

interface MoodSelectorProps {
  value: Mood;
  onChange: (value: Mood) => void;
  label: string;
}

const MOODS = [
  { value: 1, label: 'Stressed', emoji: '😫', color: 'rgba(148, 163, 184, 0.3)', glow: 'shadow-slate-500/30' },
  { value: 2, label: 'Anxious', emoji: '😰', color: 'rgba(203, 213, 225, 0.3)', glow: 'shadow-slate-400/30' },
  { value: 3, label: 'Neutral', emoji: '😐', color: 'rgba(167, 139, 250, 0.3)', glow: 'shadow-purple-400/30' },
  { value: 4, label: 'Calm', emoji: '😌', color: 'rgba(45, 212, 191, 0.3)', glow: 'shadow-teal-400/30' },
  { value: 5, label: 'Peaceful', emoji: '😇', color: 'rgba(20, 184, 166, 0.4)', glow: 'shadow-teal-500/40' },
];

export default function MoodSelector({ value, onChange, label }: MoodSelectorProps) {
  return (
    <div className="w-full max-w-2xl space-y-12">
      <div className="text-center space-y-4">
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-serif italic tracking-wide"
        >
          {label}
        </motion.h3>
        <p className="text-xs uppercase tracking-[0.4em] opacity-20">Select your current state</p>
      </div>

      <div className="flex justify-between items-center gap-6">
        {MOODS.map((m) => (
          <button
            key={m.value}
            onClick={() => onChange(m.value as Mood)}
            className="group relative flex-1 flex flex-col items-center space-y-6"
          >
            <motion.div
              animate={{
                scale: value === m.value ? 1.15 : 1,
                backgroundColor: value === m.value ? m.color : 'rgba(255,255,255,0.03)',
                boxShadow: value === m.value ? `0 0 50px ${m.color}` : 'none',
              }}
              className={`w-24 h-24 rounded-[32px] flex items-center justify-center text-4xl transition-all duration-700 border border-white/5 ${value === m.value ? 'border-white/20' : 'group-hover:bg-white/10'}`}
            >
              <span className={value === m.value ? 'filter-none' : 'grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500'}>
                {m.emoji}
              </span>
            </motion.div>
            
            <motion.span
              animate={{
                opacity: value === m.value ? 0.8 : 0.1,
                y: value === m.value ? 0 : 5,
              }}
              className="text-[10px] uppercase tracking-[0.3em] font-medium"
            >
              {m.label}
            </motion.span>

            {value === m.value && (
              <motion.div
                layoutId="active-mood-glow"
                className="absolute -inset-4 bg-white/5 rounded-[40px] -z-10 blur-xl"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
