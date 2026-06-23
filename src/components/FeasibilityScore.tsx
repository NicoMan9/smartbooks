'use client';

import { Idea } from '@/lib/types';

interface FeasibilityScoreProps {
  idea: Idea;
  compact?: boolean;
}

interface Criterion {
  name: string;
  weight: string;
  score: number;
}

function barColor(score: number): string {
  if (score >= 4) return 'bg-emerald-500';
  if (score === 3) return 'bg-amber-500';
  return 'bg-red-500';
}

function CircularProgress({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const strokeColor =
    score >= 70
      ? 'stroke-emerald-500'
      : score >= 40
        ? 'stroke-amber-500'
        : 'stroke-red-500';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="140" height="140" className="-rotate-90">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          className={strokeColor}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-900">{score}</span>
        <span className="text-sm text-gray-500">/100</span>
      </div>
    </div>
  );
}

function ScoreDots({ score }: { score: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-full ${
            i <= score ? barColor(score) : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

export default function FeasibilityScore({
  idea,
  compact = false,
}: FeasibilityScoreProps) {
  if (compact) {
    return (
      <div className="flex items-center justify-center p-4">
        <CircularProgress score={idea.feasibility_score} />
      </div>
    );
  }

  const criteria: Criterion[] = [
    { name: 'Chiarezza del pubblico', weight: '20%', score: idea.audience_score },
    { name: 'Interesse/problema concreto', weight: '25%', score: idea.problem_score },
    { name: 'Facilità di creazione', weight: '20%', score: idea.creation_score },
    { name: 'Differenziazione', weight: '20%', score: idea.differentiation_score },
    { name: 'Potenziale serie/collana', weight: '15%', score: idea.series_score },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 w-full">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Analisi fattibilità
      </h3>

      <div className="space-y-5 mb-8">
        {criteria.map((c) => (
          <div key={c.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-lg text-gray-700 font-medium">
                {c.name}
                <span className="text-sm text-gray-400 ml-2">({c.weight})</span>
              </span>
              <ScoreDots score={c.score} />
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${barColor(c.score)}`}
                style={{ width: `${(c.score / 5) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-100 pt-6 flex items-center justify-center">
        <CircularProgress score={idea.feasibility_score} />
      </div>
    </div>
  );
}
