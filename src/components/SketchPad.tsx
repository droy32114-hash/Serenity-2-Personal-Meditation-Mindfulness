import React, { useRef, useEffect, useState } from 'react';
import { Trash2, Sparkles, Wind, Eraser } from 'lucide-react';

interface Point {
  x: number;
  y: number;
  opacity: number;
  color: string;
}

const COLORS = [
  'rgba(255, 255, 255, 0.5)', // White
  'rgba(45, 212, 191, 0.5)',  // Teal
  'rgba(59, 130, 246, 0.5)',  // Blue
  'rgba(168, 85, 247, 0.5)',  // Purple
  'rgba(236, 72, 153, 0.5)',  // Pink
  'rgba(234, 179, 8, 0.5)',   // Yellow
  'rgba(16, 185, 129, 0.5)',  // Emerald
  'rgba(251, 146, 60, 0.5)',  // Soft Orange
  'rgba(248, 113, 113, 0.5)', // Soft Red
  'rgba(148, 163, 184, 0.5)', // Slate
];

export default function SketchPad() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(COLORS[0]);
  const [isFading, setIsFading] = useState(true);
  const pointsRef = useRef<Point[]>([]);
  const isFadingRef = useRef(isFading);

  useEffect(() => {
    isFadingRef.current = isFading;
  }, [isFading]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    let animationFrame: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw points
      if (isFadingRef.current) {
        pointsRef.current = pointsRef.current.filter(p => p.opacity > 0.01);
        pointsRef.current.forEach(p => {
          p.opacity *= 0.98; // Fade effect
        });
      }
      
      pointsRef.current.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(/[\d.]+\)$/g, `${p.opacity})`);
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const addPoint = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    
    pointsRef.current.push({ x, y, opacity: 1, color });
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (isDrawing) addPoint(e);
  };

  return (
    <div className="w-full h-full flex flex-col space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4">
        <div className="flex flex-wrap gap-3">
          {COLORS.map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${color === c ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-40 hover:opacity-100'}`}
              style={{ backgroundColor: c, boxShadow: color === c ? `0 0 15px ${c}` : 'none' }}
            />
          ))}
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsFading(!isFading)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full glass transition-all ${isFading ? 'bg-teal-500/20 text-teal-400 border-teal-500/30' : 'opacity-40 hover:opacity-100'}`}
          >
            <Wind size={16} className={isFading ? 'animate-pulse' : ''} />
            <span className="text-[10px] uppercase tracking-widest font-medium">
              {isFading ? 'Fading On' : 'Fading Off'}
            </span>
          </button>

          <button 
            onClick={() => { pointsRef.current = []; }}
            className="p-3 glass rounded-full opacity-40 hover:opacity-100 transition-opacity text-white"
            title="Clear Canvas"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 glass rounded-[40px] overflow-hidden cursor-crosshair relative shadow-2xl">
        <canvas
          ref={canvasRef}
          onMouseDown={() => setIsDrawing(true)}
          onMouseUp={() => setIsDrawing(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setIsDrawing(true)}
          onTouchEnd={() => setIsDrawing(false)}
          onTouchMove={handleMouseMove}
          className="w-full h-full"
        />
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-5">
          <Sparkles size={120} />
        </div>
      </div>
    </div>
  );
}
