'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import PricingTable from '@/components/PricingTable';
import { useTranslation } from '@/contexts/LocaleContext';
import type { PlanType } from '@/lib/types';

export default function PricingPage() {
  const { user, profile, loading, updateProfile } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [upgradeSuccess, setUpgradeSuccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  const handleSelectPlan = async (plan: PlanType) => {
    if (!profile || plan === profile.plan) return;
    setSelectedPlan(plan);
    await updateProfile({ plan });
    setUpgradeSuccess(true);
  };

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {upgradeSuccess ? (
        <div className="text-center py-12">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 mb-6">
            <p className="text-2xl font-bold text-green-800 mb-2">{t('pricing.upgradeSuccess')}</p>
            <p className="text-lg text-green-700">
              {t('pricing.upgradeSuccessBody', { plan: selectedPlan ?? profile.plan })}
            </p>
          </div>
          <button
            onClick={() => router.push('/idee')}
            className="px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
          >
            {t('pricing.backToIdeas')}
          </button>
        </div>
      ) : (
        <>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('pricing.title')}</h1>
            <p className="text-lg text-gray-600">{t('pricing.subtitle')}</p>
          </div>

          <PricingTable currentPlan={profile.plan} onSelectPlan={handleSelectPlan} />

          <div className="text-center mt-8">
            <button
              onClick={() => router.back()}
              className="text-base text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← {t('ideas.undo')}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
