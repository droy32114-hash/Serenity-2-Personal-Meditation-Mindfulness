import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Session } from '../types';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface GuidedSessionPlayerProps {
  session: Session;
  onClose: () => void;
}

export default function GuidedSessionPlayer({ session, onClose }: GuidedSessionPlayerProps) {
  const [step, setStep] = useState(0);
  const parts = session.content.split('. ').filter(p => p.trim().length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-3xl" />
      
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors z-10"
      >
        <X size={20} />
      </button>

      <div className="relative w-full max-w-3xl text-center space-y-12">
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-40">{session.category}</span>
          <h2 className="text-2xl font-serif italic">{session.title}</h2>
        </div>

        <div className="h-64 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="text-4xl md:text-5xl font-serif leading-relaxed italic"
            >
              {parts[step]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center space-x-8">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            className="p-4 rounded-full glass disabled:opacity-10"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex space-x-2">
            {parts.map((_, i) => (
              <div 
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                  i === step ? 'bg-white w-4' : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              if (step === parts.length - 1) {
                onClose();
              } else {
                setStep(s => s + 1);
              }
            }}
            className="p-4 rounded-full glass"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
