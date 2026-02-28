import { useState } from 'react';
import { motion } from 'motion/react';

interface ThoughtDumpProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ThoughtDump({ value, onChange }: ThoughtDumpProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif italic tracking-wide">Thought Dump</h2>
        <p className="text-xs opacity-40 uppercase tracking-[0.3em]">Release what's on your mind before we begin</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-[40px] p-10 shadow-2xl"
      >
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write freely... let it all out."
          className="w-full h-64 bg-transparent border-none focus:ring-0 text-xl font-serif italic resize-none placeholder:opacity-10"
        />
      </motion.div>

      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] opacity-20">
          This will be saved in your journey history.
        </p>
      </div>
    </div>
  );
}
