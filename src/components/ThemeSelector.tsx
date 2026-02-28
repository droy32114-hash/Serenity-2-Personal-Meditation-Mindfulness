import { Theme } from '../types';
import { Moon, Sun, Cloud } from 'lucide-react';

interface ThemeSelectorProps {
  current: Theme;
  onSelect: (theme: Theme) => void;
}

export default function ThemeSelector({ current, onSelect }: ThemeSelectorProps) {
  const themes: { id: Theme; label: string; icon: any }[] = [
    { id: 'night', label: 'Night Sky', icon: Moon },
    { id: 'minimal', label: 'Minimal', icon: Sun },
    { id: 'soft', label: 'Soft Glow', icon: Cloud },
  ];

  return (
    <div className="flex items-center space-x-2 p-1 glass rounded-full">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${
            current === t.id ? 'bg-white text-black' : 'hover:bg-white/5'
          }`}
        >
          <t.icon size={14} />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}
