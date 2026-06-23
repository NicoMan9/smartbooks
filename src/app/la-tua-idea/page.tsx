'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import FeasibilityScore from '@/components/FeasibilityScore';
import PricingTable from '@/components/PricingTable';
import WhatsAppButton from '@/components/WhatsAppButton';
import { evaluateUserIdea } from '@/lib/mock-ai';
import { canSaveIdea } from '@/lib/usage-limits';
import UpgradeModal from '@/components/UpgradeModal';
import { useTranslation } from '@/contexts/LocaleContext';
import {
  getCategoryLabel,
  getOnboardingCategoryValue,
  YOUR_IDEA_CATEGORY_KEYS,
} from '@/lib/i18n/translations';
import { saveIdea, isIdeaSaved } from '@/lib/saved-ideas-storage';
import type { Idea, PlanType } from '@/lib/types';

export default function LaTuaIdeaPage() {
  const { user, profile, loading, savedIdeasCount, refreshSavedCount } = useAuth();
  const { t, locale } = useTranslation();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [audience, setAudience] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState<Idea | null>(null);
  const [saved, setSaved] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);

  const categoryOptions = YOUR_IDEA_CATEGORY_KEYS.map((key) => ({
    key,
    value: getOnboardingCategoryValue(key),
    label: getCategoryLabel(locale, key),
  }));

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category) return;

    setEvaluating(true);
    const evaluated = evaluateUserIdea({ title, category, audience: audience || undefined }, profile!.plan);
    setResult(evaluated);
    setSaved(isIdeaSaved(evaluated.id));
    setEvaluating(false);
  };

  const handleSaveIdea = () => {
    if (!result || !profile) return;

    if (!canSaveIdea(profile.plan, savedIdeasCount)) {
      setShowUpgrade(true);
      return;
    }

    if (!isIdeaSaved(result.id)) {
      saveIdea(result, user?.id);
      refreshSavedCount();
    }
    setSaved(true);
  };

  const handleGoToProjects = () => router.push('/progetti');

  const handleCreateProject = () => {
    if (!result) return;
    if (!isIdeaSaved(result.id)) {
      saveIdea(result, user?.id);
      refreshSavedCount();
    }

    router.push(`/crea-progetto/${result.id}`);
  };

  const handleSelectPlan = () => router.push('/pricing');

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  if (profile.plan !== 'studio') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('yourIdea.studioOnlyTitle')}</h1>
          <p className="text-lg text-gray-600 mb-2">{t('yourIdea.studioOnlyBody')}</p>
          <p className="text-gray-500 mb-8">{t('yourIdea.studioOnlyDetail')}</p>
          <PricingTable currentPlan={profile.plan} onSelectPlan={handleSelectPlan} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('yourIdea.title')}</h1>
      <p className="text-gray-600 mb-6">{t('yourIdea.subtitle')}</p>

      {!result ? (
        <form onSubmit={handleEvaluate} className="space-y-5">
          <div>
            <label htmlFor="title" className="block text-base font-medium text-gray-700 mb-1">
              {t('yourIdea.ideaLabel')}
            </label>
            <textarea
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              placeholder={t('yourIdea.ideaPlaceholder')}
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-base font-medium text-gray-700 mb-1">
              {t('yourIdea.categoryLabel')}
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="">{t('yourIdea.selectCategory')}</option>
              {categoryOptions.map((cat) => (
                <option key={cat.key} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="audience" className="block text-base font-medium text-gray-700 mb-1">
              {t('yourIdea.audienceLabel')}
            </label>
            <input
              id="audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={t('yourIdea.audiencePlaceholder')}
            />
          </div>

          <button
            type="submit"
            disabled={evaluating || !title.trim() || !category}
            className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {evaluating ? t('yourIdea.evaluating') : t('yourIdea.evaluate')}
          </button>
        </form>
      ) : (
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full">
                {result.category}
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-4">{result.title}</h2>

            <div className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">{t('yourIdea.idealAudience')}</h3>
                <p className="text-gray-600">{result.ideal_audience}</p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">{t('yourIdea.whyWork')}</h3>
                <p className="text-gray-600">{result.why_it_could_work}</p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">{t('yourIdea.risks')}</h3>
                <p className="text-gray-600">{result.risks}</p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">{t('yourIdea.howImprove')}</h3>
                <p className="text-gray-600">{result.how_to_improve}</p>
              </div>
              <FeasibilityScore idea={result} />
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleSaveIdea}
              disabled={saved}
              className={`w-full py-4 text-lg font-semibold rounded-xl border-2 transition-colors flex items-center justify-center gap-2 ${
                saved
                  ? 'border-green-500 text-green-700 bg-green-50 cursor-default'
                  : 'border-blue-600 text-blue-600 hover:bg-blue-50'
              }`}
            >
              {!saved && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              )}
              {saved ? t('yourIdea.savedCheck') : t('yourIdea.saveIdea')}
            </button>

            {saved && (
              <button
                onClick={handleGoToProjects}
                className="w-full py-3 text-base font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                {t('yourIdea.viewInProjects')}
              </button>
            )}

            <button
              onClick={handleCreateProject}
              className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
            >
              {t('yourIdea.createProjectFromIdea')}
            </button>

            <WhatsAppButton
              message={t('yourIdea.whatsappMessage', { title: result.title, score: result.feasibility_score })}
              label={t('yourIdea.whatsappLabel')}
            />

            <button
              onClick={() => {
                setResult(null);
                setSaved(false);
              }}
              className="w-full py-3 text-base text-gray-500 hover:text-gray-700 transition-colors"
            >
              {t('yourIdea.evaluateAnother')}
            </button>
          </div>

          <UpgradeModal
            isOpen={showUpgrade}
            onClose={() => setShowUpgrade(false)}
            featureKey="upgrade.features.saveMoreIdeas"
            currentPlan={profile.plan}
          />
        </div>
      )}
    </div>
  );
}
