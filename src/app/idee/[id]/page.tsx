'use client';

import { use, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import FeasibilityScore from '@/components/FeasibilityScore';
import BookCover from '@/components/BookCover';
import UpgradeModal from '@/components/UpgradeModal';
import { SEED_IDEAS } from '@/data/seed-ideas';
import { canSaveIdea, canCreateProject } from '@/lib/usage-limits';
import { useTranslation } from '@/contexts/LocaleContext';
import type { Idea } from '@/lib/types';

export default function IdeaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, profile, usage, loading, savedIdeasCount, refreshSavedCount } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [idea, setIdea] = useState<Idea | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [upgradeFeatureKey, setUpgradeFeatureKey] = useState('upgrade.features.saveMoreIdeas');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [user, loading, router]);

  useEffect(() => {
    const found = SEED_IDEAS.find((i) => i.id === id);
    setIdea(found || null);

    const savedIdeas = JSON.parse(localStorage.getItem('smartbooks_saved_ideas') || '[]');
    setSaved(savedIdeas.some((s: { idea_id: string }) => s.idea_id === id));
  }, [id]);

  const handleSave = () => {
    if (!profile || !idea) return;

    if (!canSaveIdea(profile.plan, savedIdeasCount)) {
      setUpgradeFeatureKey('upgrade.features.saveMoreIdeas');
      setShowUpgrade(true);
      return;
    }

    const savedIdeas = JSON.parse(localStorage.getItem('smartbooks_saved_ideas') || '[]');
    if (!savedIdeas.some((s: { idea_id: string }) => s.idea_id === idea.id)) {
      savedIdeas.push({
        id: crypto.randomUUID(),
        user_id: user?.id,
        idea_id: idea.id,
        idea,
        status: 'saved',
        saved_at: new Date().toISOString(),
      });
      localStorage.setItem('smartbooks_saved_ideas', JSON.stringify(savedIdeas));
      setSaved(true);
      refreshSavedCount();
    }
  };

  const handleCreateProject = () => {
    if (!profile || !usage || !idea) return;

    if (!canCreateProject(profile.plan, usage.projects_created_count)) {
      setUpgradeFeatureKey('upgrade.features.createMoreProjects');
      setShowUpgrade(true);
      return;
    }

    router.push(`/crea-progetto/${idea.id}`);
  };

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <p className="text-lg text-gray-500">{t('ideas.notFound')}</p>
          <button onClick={() => router.push('/idee')} className="mt-4 text-blue-600 font-medium text-lg">
            {t('ideas.backToIdeas')}
          </button>
        </div>
      </div>
    );
  }

  const isCreatorOrAbove = profile.plan === 'creator' || profile.plan === 'studio';

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex gap-5 mb-5">
          <BookCover idea={idea} size="lg" />
          <div className="flex-1 min-w-0">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full mb-3">
              {idea.category}
            </span>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{idea.title}</h1>
            <p className="text-gray-600">{idea.ideal_audience}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-base font-semibold text-gray-700 mb-1">{t('ideas.whySuggest')}</h2>
            <p className="text-gray-600 text-lg">{idea.short_reason}</p>
            {isCreatorOrAbove && idea.full_reason && (
              <p className="text-gray-600 mt-2">{idea.full_reason}</p>
            )}
          </div>

          <div>
            <h2 className="text-base font-semibold text-gray-700 mb-1">{t('ideas.whyCouldWork')}</h2>
            <p className="text-gray-600 text-lg">{idea.why_it_could_work}</p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-gray-700 mb-1">{t('ideas.risks')}</h2>
            <p className="text-gray-600 text-lg">{idea.risks}</p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-gray-700 mb-1">{t('ideas.howToImprove')}</h2>
            <p className="text-gray-600 text-lg">{idea.how_to_improve}</p>
          </div>

          <FeasibilityScore idea={idea} />
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={handleSave}
          disabled={saved}
          className={`w-full py-4 text-lg font-semibold rounded-xl border-2 transition-colors ${
            saved
              ? 'border-green-500 text-green-700 bg-green-50 cursor-default'
              : 'border-blue-600 text-blue-600 hover:bg-blue-50'
          }`}
        >
          {saved ? t('ideas.savedCheck') : t('ideas.saveIdea')}
        </button>

        <button
          onClick={handleCreateProject}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
        >
          {t('ideas.createProject')}
        </button>

        <button
          onClick={() => router.back()}
          className="w-full py-3 text-base text-gray-500 hover:text-gray-700 transition-colors"
        >
          &larr; {t('ideas.undo')}
        </button>
      </div>

      <UpgradeModal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        featureKey={upgradeFeatureKey}
        currentPlan={profile.plan}
      />
    </div>
  );
}
