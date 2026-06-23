'use client';

import { PlanType } from '@/lib/types';
import { PLAN_LIMITS } from '@/lib/plans';
import { useTranslation } from '@/contexts/LocaleContext';

interface UsageLimitBoxProps {
  plan: PlanType;
  ideasViewedToday: number;
  savedIdeasCount: number;
  projectsThisMonth: number;
}

interface LimitRow {
  label: string;
  current: number;
  max: number;
}

function ProgressRow({ label, current, max }: LimitRow) {
  const isUnlimited = !isFinite(max);
  const ratio = isUnlimited ? 0 : max > 0 ? current / max : 0;
  const atLimit = !isUnlimited && current >= max;
  const nearLimit = !isUnlimited && ratio >= 0.8 && !atLimit;

  let barColor = 'bg-blue-500';
  if (atLimit) barColor = 'bg-red-500';
  else if (nearLimit) barColor = 'bg-amber-500';

  const displayMax = isUnlimited ? '∞' : max;

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-lg text-gray-700">{label}</span>
        <span
          className={`text-lg font-semibold ${
            atLimit
              ? 'text-red-600'
              : nearLimit
                ? 'text-amber-600'
                : 'text-gray-900'
          }`}
        >
          {current}/{displayMax}
        </span>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{
            width: isUnlimited ? '0%' : `${Math.min(ratio * 100, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

export default function UsageLimitBox({
  plan,
  ideasViewedToday,
  savedIdeasCount,
  projectsThisMonth,
}: UsageLimitBoxProps) {
  const { t } = useTranslation();
  const limits = PLAN_LIMITS[plan];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
      <h4 className="text-lg font-semibold text-gray-900 mb-2">{t('usage.title')}</h4>
      <ProgressRow
        label={t('usage.ideasToday')}
        current={ideasViewedToday}
        max={limits.maxIdeasPerDay}
      />
      <ProgressRow
        label={t('usage.ideasSaved')}
        current={savedIdeasCount}
        max={limits.maxSavedIdeas}
      />
      <ProgressRow
        label={t('usage.projectsMonth')}
        current={projectsThisMonth}
        max={limits.maxProjectsPerMonth}
      />
    </div>
  );
}
