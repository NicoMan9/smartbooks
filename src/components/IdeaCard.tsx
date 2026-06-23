'use client';

import { Idea } from '@/lib/types';
import BookCover from './BookCover';
import { useTranslation } from '@/contexts/LocaleContext';
import { getDifficultyLabel, getPotentialLabel } from '@/lib/i18n/translations';

interface IdeaCardProps {
  idea: Idea;
  onInterested: () => void;
  onNotForMe: () => void;
  onViewDetails: () => void;
}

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
  const { t, locale } = useTranslation();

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
            <span className="font-semibold text-gray-700">{t('ideas.audience')}: </span>
            {idea.ideal_audience}
          </p>
        </div>
      </div>

      <p className="text-lg text-gray-600 mb-6">
        <span className="font-semibold text-gray-700">{t('ideas.whySuggest')}: </span>
        {idea.short_reason}
      </p>

      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{t('ideas.potential')}</span>
          <span className="text-sm font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
            {getPotentialLabel(locale, idea.potential)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{t('ideas.difficulty')}</span>
          <span className="text-sm font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-700">
            {getDifficultyLabel(locale, idea.difficulty)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{t('ideas.feasibility')}</span>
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
          className="flex-1 py-4 px-8 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          {t('ideas.interested')}
        </button>
        <button
          onClick={onNotForMe}
          className="flex-1 py-4 px-8 text-lg font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 active:bg-gray-100 rounded-xl transition-colors"
        >
          {t('ideas.notForMe')}
        </button>
      </div>

      <button
        onClick={onViewDetails}
        className="w-full text-center text-blue-600 hover:text-blue-700 text-lg font-medium py-2 transition-colors"
      >
        {t('ideas.viewDetails')}
      </button>
    </div>
  );
}
