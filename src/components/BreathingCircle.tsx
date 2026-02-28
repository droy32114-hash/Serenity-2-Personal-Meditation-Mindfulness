import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function BreathingCircle() {
  const [phase, setPhase] = useState<'inhale' | 'exhale' | 'hold'>('inhale');
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => {
        if (prev === 'inhale') return 'hold';
        if (prev === 'hold') return 'exhale';
        return 'inhale';
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (phase === 'inhale') {
      const id = Date.now();
      setParticles(prev => [...prev, { id, x: Math.random() * 200 - 100, y: Math.random() * 200 - 100 }]);
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== id));
      }, 4000);
    }
  }, [phase]);

  return (
    <div className="flex flex-col items-center justify-center space-y-16">
      <div className="relative flex items-center justify-center">
        {/* Ripple Effect */}
        <AnimatePresence>
          {phase === 'inhale' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 4, ease: "easeOut" }}
              className="absolute w-48 h-48 rounded-full border border-white/20"
            />
          )}
        </AnimatePresence>

        {/* Outer Glow */}
        <motion.div
          animate={{
            scale: phase === 'inhale' ? 1.6 : phase === 'hold' ? 1.6 : 1,
            opacity: phase === 'inhale' ? 0.4 : 0.2,
            backgroundColor: phase === 'inhale' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255, 255, 255, 0.1)',
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="absolute w-72 h-72 rounded-full blur-3xl"
        />
        
        {/* Main Circle */}
        <motion.div
          animate={{
            scale: phase === 'inhale' ? 1.3 : phase === 'hold' ? 1.3 : 1,
            borderColor: phase === 'inhale' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.2)',
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="w-56 h-56 rounded-full border-2 flex items-center justify-center glass relative z-10 overflow-hidden"
        >
          <motion.div
            animate={{
              scale: phase === 'inhale' ? 0.9 : phase === 'hold' ? 0.9 : 0.3,
              opacity: phase === 'inhale' ? 0.8 : 0.4,
              backgroundColor: phase === 'inhale' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="w-full h-full rounded-full"
          />

          {/* Floating Particles */}
          <AnimatePresence>
            {particles.map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: 0.6, scale: 1, x: p.x, y: p.y }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 4 }}
                className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <motion.div
        key={phase}
        initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
        transition={{ duration: 1 }}
        className="text-3xl font-serif italic tracking-[0.3em] uppercase opacity-40"
      >
        {phase === 'inhale' ? 'Inhale' : phase === 'hold' ? 'Hold' : 'Exhale'}
      </motion.div>
    </div>
  );
}
