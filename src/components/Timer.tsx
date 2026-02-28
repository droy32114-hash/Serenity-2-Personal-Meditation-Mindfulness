import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Bell } from 'lucide-react';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [inputMinutes, setInputMinutes] = useState(5);

  useEffect(() => {
    let interval: any;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
      audio.play().catch(() => {}); // Fallback if blocked
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setIsActive(false);
    setSeconds(inputMinutes * 60);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      <div className="text-8xl font-mono tracking-tighter tabular-nums opacity-90">
        {seconds > 0 ? formatTime(seconds) : formatTime(inputMinutes * 60)}
      </div>

      <div className="flex items-center space-x-6">
        {!isActive && seconds === 0 ? (
          <div className="flex items-center space-x-4">
            {[1, 5, 10, 20].map(m => (
              <button
                key={m}
                onClick={() => {
                  setInputMinutes(m);
                  setSeconds(m * 60);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  inputMinutes === m ? 'bg-white text-black' : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        ) : (
          <>
            <button
              onClick={toggle}
              className="w-16 h-16 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              {isActive ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
            <button
              onClick={reset}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors opacity-50"
            >
              <RotateCcw size={18} />
            </button>
          </>
        )}
      </div>

      <AnimatePresence>
        {seconds === 0 && !isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-2 text-white/40"
          >
            <Bell size={14} />
            <span className="text-xs uppercase tracking-widest">Silence Mode Active</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
