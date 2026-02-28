import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Theme } from '../types';

interface AtmosphereProps {
  theme: Theme;
}

export default function Atmosphere({ theme }: AtmosphereProps) {
  const [shootingStars, setShootingStars] = useState<{ id: number; top: string; left: string; delay: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();
      const top = Math.random() * 50 + '%';
      const left = Math.random() * 100 + '%';
      const delay = '0s';
      
      setShootingStars(prev => [...prev, { id, top, left, delay }]);
      
      setTimeout(() => {
        setShootingStars(prev => prev.filter(s => s.id !== id));
      }, 3000);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="atmosphere-container">
      {/* Stars Layer */}
      {theme !== 'minimal' && <div className="stars" />}
      
      {/* Shooting Stars */}
      {theme === 'night' && shootingStars.map(star => (
        <div 
          key={star.id} 
          className="shooting-star" 
          style={{ top: star.top, left: star.left, animationDelay: star.delay }} 
        />
      ))}

      {/* Fog Layer */}
      {theme !== 'minimal' && <div className="fog" />}

      {/* Gradient Waves */}
      {theme !== 'minimal' && <div className="waves" />}

      {/* Dynamic Theme Gradients */}
      <motion.div
        animate={{
          opacity: theme === 'night' ? 0.4 : theme === 'soft' ? 0.3 : 0,
        }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: theme === 'night' 
            ? 'radial-gradient(circle at 50% 30%, #0f172a 0%, transparent 60%)'
            : 'radial-gradient(circle at 20% 20%, #064e3b 0%, transparent 40%)'
        }}
      />
    </div>
  );
}
