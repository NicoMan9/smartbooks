'use client';

import { Idea } from '@/lib/types';
import BookCover from './BookCover';

interface IdeaCardProps {
  idea: Idea;
  onInterested: () => void;
  onNotForMe: () => void;
  onViewDetails: () => void;
}

const POTENTIAL_CONFIG = {
  high: { label: 'Alto', color: 'bg-emerald-100 text-emerald-700' },
  medium: { label: 'Medio', color: 'bg-amber-100 text-amber-700' },
  low: { label: 'Basso', color: 'bg-red-100 text-red-700' },
} as const;

const DIFFICULTY_CONFIG = {
  easy: { label: 'Facile', color: 'bg-emerald-100 text-emerald-700' },
  medium: { label: 'Media', color: 'bg-amber-100 text-amber-700' },
  advanced: { label: 'Avanzata', color: 'bg-red-100 text-red-700' },
} as const;

function scoreColor(score: number): string {
  if (score >= 70) return 'text-emerald-600';
  if (score >= 40) return 'text-amber-600';
  return 'text-red-600';
}

export default function IdeaCard({
  idea,
  onInterested,
  onNotForMe,
  onViewDetails,
}: IdeaCardProps) {
  const potential = POTENTIAL_CONFIG[idea.potential];
  const difficulty = DIFFICULTY_CONFIG[idea.difficulty];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 w-full max-w-2xl mx-auto">
      <div className="flex gap-5 mb-5">
        <BookCover idea={idea} size="lg" />

        <div className="flex-1 min-w-0">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-3">
            {idea.category}
          </span>

          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 leading-tight">
            {idea.title}
          </h2>

          <p className="text-base text-gray-600">
            <span className="font-semibold text-gray-700">Pubblico: </span>
            {idea.ideal_audience}
          </p>
        </div>
      </div>

      <p className="text-lg text-gray-600 mb-6">
        <span className="font-semibold text-gray-700">
          Perch&eacute; te la proponiamo:{' '}
        </span>
        {idea.short_reason}
      </p>

      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Potenziale</span>
          <span
            className={`text-sm font-semibold px-3 py-1 rounded-full ${potential.color}`}
          >
            {potential.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Difficolt&agrave;</span>
          <span
            className={`text-sm font-semibold px-3 py-1 rounded-full ${difficulty.color}`}
          >
            {difficulty.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Fattibilit&agrave;</span>
          <span
            className={`text-sm font-bold px-3 py-1 rounded-full bg-gray-100 ${scoreColor(idea.feasibility_score)}`}
          >
            {idea.feasibility_score}/100
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <button
          onClick={onInterested}
          className="flex-1 py-4 px-8 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors"
        >
          Mi interessa
        </button>
        <button
          onClick={onNotForMe}
          className="flex-1 py-4 px-8 text-lg font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 active:bg-gray-100 rounded-xl transition-colors"
        >
          Non fa per me
        </button>
      </div>

      <button
        onClick={onViewDetails}
        className="w-full text-center text-blue-600 hover:text-blue-700 text-lg font-medium py-2 transition-colors"
      >
        Vedi dettagli &rarr;
      </button>
    </div>
  );
}
