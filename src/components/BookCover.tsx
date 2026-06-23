'use client';

import { Idea } from '@/lib/types';

interface BookCoverProps {
  idea: Idea;
  size?: 'sm' | 'md' | 'lg';
}

const CATEGORY_STYLES: Record<string, { gradient: string; emoji: string }> = {
  'Storie per bambini': { gradient: 'from-sky-400 to-indigo-500', emoji: '🐉' },
  'Emozioni bambini': { gradient: 'from-rose-400 to-pink-500', emoji: '💛' },
  'Educazione finanziaria per bambini': { gradient: 'from-amber-400 to-orange-500', emoji: '🐜' },
  'Attività per famiglie': { gradient: 'from-emerald-400 to-teal-500', emoji: '🎲' },
  'Self-help semplice': { gradient: 'from-violet-400 to-purple-500', emoji: '✨' },
  'Crescita personale': { gradient: 'from-cyan-400 to-blue-500', emoji: '🌱' },
  'Business base': { gradient: 'from-slate-500 to-gray-700', emoji: '💼' },
  'Produttività': { gradient: 'from-blue-400 to-indigo-600', emoji: '⏰' },
  'Abitudini': { gradient: 'from-green-400 to-emerald-600', emoji: '📓' },
  'Libretti educativi': { gradient: 'from-yellow-400 to-amber-500', emoji: '📚' },
};

const DEFAULT_STYLE = { gradient: 'from-gray-400 to-gray-600', emoji: '📖' };

const SIZE_CONFIG = {
  sm: { wrapper: 'w-20 h-28', emoji: 'text-2xl', title: 'text-[8px] leading-tight', padding: 'p-2' },
  md: { wrapper: 'w-32 h-44', emoji: 'text-4xl', title: 'text-[10px] leading-tight', padding: 'p-3' },
  lg: { wrapper: 'w-48 h-64', emoji: 'text-5xl', title: 'text-xs leading-tight', padding: 'p-4' },
};

export default function BookCover({ idea, size = 'md' }: BookCoverProps) {
  const style = CATEGORY_STYLES[idea.category] || DEFAULT_STYLE;
  const emoji = idea.cover_emoji || style.emoji;
  const gradient = idea.cover_color ? `from-${idea.cover_color}-400 to-${idea.cover_color}-600` : style.gradient;
  const s = SIZE_CONFIG[size];

  return (
    <div
      className={`${s.wrapper} bg-gradient-to-br ${gradient} rounded-lg shadow-md flex flex-col items-center justify-between ${s.padding} relative overflow-hidden shrink-0`}
    >
      <div className="absolute inset-0 bg-white/5 rounded-lg" />

      <div className="absolute top-0 left-0 w-[3px] h-full bg-black/10 rounded-l-lg" />

      <div className={`${s.emoji} mt-auto mb-1 drop-shadow-sm`}>
        {emoji}
      </div>

      <div className="w-full mt-auto">
        <p className={`${s.title} font-bold text-white text-center line-clamp-3 drop-shadow-sm`}>
          {idea.title}
        </p>
      </div>

      <div className="absolute bottom-1 right-2">
        <span className="text-white/40 text-[7px] font-medium">SmartBooks</span>
      </div>
    </div>
  );
}
