'use client';

import { UserProfile } from '@/lib/types';
import PlanBadge from './PlanBadge';
import UsageLimitBox from './UsageLimitBox';
import Link from 'next/link';
import { useTranslation } from '@/contexts/LocaleContext';

interface AccountUsagePanelProps {
  profile: UserProfile;
  usage: {
    ideasViewedToday: number;
    savedIdeasCount: number;
    projectsThisMonth: number;
  };
}

export default function AccountUsagePanel({ profile, usage }: AccountUsagePanelProps) {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-lg mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-blue-600">
              {profile.full_name?.charAt(0)?.toUpperCase() || '?'}
            </span>
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-gray-900 truncate">{profile.full_name}</h2>
            <p className="text-lg text-gray-500 truncate">{profile.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-lg text-gray-600">{t('common.plan')}:</span>
          <PlanBadge plan={profile.plan} />
        </div>
      </div>

      <UsageLimitBox
        plan={profile.plan}
        ideasViewedToday={usage.ideasViewedToday}
        savedIdeasCount={usage.savedIdeasCount}
        projectsThisMonth={usage.projectsThisMonth}
      />

      <div className="flex flex-col gap-3">
        <Link
          href="/pricing"
          className="block w-full py-4 px-8 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors text-center"
        >
          {t('account.changePlan')}
        </Link>
      </div>
    </div>
  );
}
