'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import IdeaCard from '@/components/IdeaCard';
import UsageLimitBox from '@/components/UsageLimitBox';
import UpgradeModal from '@/components/UpgradeModal';
import { generateIdeasForUser } from '@/lib/mock-ai';
import { canViewIdea, canSaveIdea } from '@/lib/usage-limits';
import { PLAN_LIMITS } from '@/lib/plans';
import { useTranslation } from '@/contexts/LocaleContext';
import type { Idea } from '@/lib/types';

export default function IdeePage() {
  const { user, profile, usage, loading, savedIdeasCount, trackIdeaViewed, refreshSavedCount } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [upgradeFeatureKey, setUpgradeFeatureKey] = useState('upgrade.features.saveMoreIdeas');
  const [loadingIdeas, setLoadingIdeas] = useState(true);
  const [skippedHistory, setSkippedHistory] = useState<number[]>([]);
  const [undosUsedToday, setUndosUsedToday] = useState(0);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (profile) {
      setLoadingIdeas(true);
      const userIdeas = generateIdeasForUser(profile);
      setIdeas(userIdeas);
      setLoadingIdeas(false);
    }
  }, [profile]);

  useEffect(() => {
    const stored = localStorage.getItem('smartbooks_undos_today');
    if (stored) {
      const parsed = JSON.parse(stored);
      const today = new Date().toISOString().split('T')[0];
      if (parsed.date === today) {
        setUndosUsedToday(parsed.count);
      }
    }
  }, []);

  const persistUndoCount = (count: number) => {
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('smartbooks_undos_today', JSON.stringify({ date: today, count }));
  };

  const handleInterested = useCallback(() => {
    if (!profile || !usage) return;

    if (!canSaveIdea(profile.plan, savedIdeasCount)) {
      setUpgradeFeatureKey('upgrade.features.saveMoreIdeas');
      setShowUpgrade(true);
      return;
    }

    const idea = ideas[currentIndex];
    const saved = JSON.parse(localStorage.getItem('smartbooks_saved_ideas') || '[]');
    const alreadySaved = saved.some((s: { idea_id: string }) => s.idea_id === idea.id);

    if (!alreadySaved) {
      saved.push({
        id: crypto.randomUUID(),
        user_id: user?.id,
        idea_id: idea.id,
        idea,
        status: 'saved',
        saved_at: new Date().toISOString(),
      });
      localStorage.setItem('smartbooks_saved_ideas', JSON.stringify(saved));
      refreshSavedCount();
    }

    trackIdeaViewed();
    router.push(`/idee/${idea.id}`);
  }, [ideas, currentIndex, profile, usage, savedIdeasCount, user, router, trackIdeaViewed, refreshSavedCount]);

  const handleNotForMe = useCallback(() => {
    trackIdeaViewed();
    setSkippedHistory((prev) => [...prev, currentIndex]);
    if (currentIndex < ideas.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }, [currentIndex, ideas.length, trackIdeaViewed]);

  const handleUndo = useCallback(() => {
    if (!profile) return;

    const maxUndo = PLAN_LIMITS[profile.plan].maxUndoPerDay;
    if (maxUndo === 0) {
      setUpgradeFeatureKey('upgrade.features.undo');
      setShowUpgrade(true);
      return;
    }
    if (undosUsedToday >= maxUndo) {
      setUpgradeFeatureKey('upgrade.features.moreUndo');
      setShowUpgrade(true);
      return;
    }

    if (skippedHistory.length === 0) return;

    const previousIndex = skippedHistory[skippedHistory.length - 1];
    setSkippedHistory((prev) => prev.slice(0, -1));
    setCurrentIndex(previousIndex);

    const newCount = undosUsedToday + 1;
    setUndosUsedToday(newCount);
    persistUndoCount(newCount);
  }, [profile, skippedHistory, undosUsedToday]);

  const handleViewDetails = useCallback(() => {
    if (!profile || !usage) return;

    if (!canViewIdea(profile.plan, usage.ideas_viewed_count)) {
      setUpgradeFeatureKey('upgrade.features.moreIdeasToday');
      setShowUpgrade(true);
      return;
    }

    trackIdeaViewed();
    const idea = ideas[currentIndex];
    router.push(`/idee/${idea.id}`);
  }, [ideas, currentIndex, profile, usage, router, trackIdeaViewed]);

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  const planLimit = PLAN_LIMITS[profile.plan];
  const totalViewed = usage?.ideas_viewed_count || 0;
  const isUnlimited = planLimit.maxIdeasPerDay === Infinity;
  const remainingIdeas = isUnlimited
    ? null
    : Math.max(0, planLimit.maxIdeasPerDay - totalViewed);
  const allIdeasSeen = currentIndex >= ideas.length - 1 && ideas.length > 0;
  const limitReached = remainingIdeas !== null && remainingIdeas <= 0;

  const canUndo = skippedHistory.length > 0;
  const maxUndo = planLimit.maxUndoPerDay;
  const remainingUndos = maxUndo - undosUsedToday;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('ideas.title')}</h1>
        <span className="text-sm text-gray-400 font-medium">
          {remainingIdeas === null
            ? t('ideas.unlimitedIdeas')
            : `${remainingIdeas} ${remainingIdeas === 1 ? t('ideas.remainingOne') : t('ideas.remainingMany')}`}
        </span>
      </div>

      <div>
        {loadingIdeas ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">{t('ideas.loading')}</p>
          </div>
        ) : limitReached ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-6">
              <p className="text-xl font-semibold text-gray-900 mb-2">{t('ideas.limitReachedTitle')}</p>
              <p className="text-gray-600">{t('ideas.limitReachedBody')}</p>
            </div>

            <UsageLimitBox
              plan={profile.plan}
              ideasViewedToday={totalViewed}
              savedIdeasCount={savedIdeasCount}
              projectsThisMonth={usage?.projects_created_count || 0}
            />

            <div className="mt-6 text-center">
              <button
                onClick={() => { setUpgradeFeatureKey('upgrade.features.unlimitedIdeas'); setShowUpgrade(true); }}
                className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
              >
                {t('ideas.seePlans')}
              </button>
            </div>
          </div>
        ) : allIdeasSeen ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <p className="text-xl font-semibold text-gray-900 mb-2">{t('ideas.allSeenTitle')}</p>
            <p className="text-gray-600">{t('ideas.allSeenBody')}</p>
          </div>
        ) : ideas.length > 0 ? (
          <>
            {canUndo && (
              <button
                onClick={handleUndo}
                disabled={maxUndo === 0 || remainingUndos <= 0}
                className={`w-full mb-4 flex items-center justify-center gap-2 py-3 px-6 text-base font-medium rounded-xl transition-colors ${
                  maxUndo > 0 && remainingUndos > 0
                    ? 'text-amber-700 bg-amber-50 border-2 border-amber-200 hover:bg-amber-100 hover:border-amber-300'
                    : 'text-gray-400 bg-gray-100 border-2 border-gray-200 cursor-not-allowed'
                }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a5 5 0 015 5v2M3 10l4-4m-4 4l4 4" />
                </svg>
                {maxUndo === 0
                  ? t('ideas.undoCreator')
                  : remainingUndos > 0
                    ? t('ideas.undoRemaining', { remaining: remainingUndos, max: maxUndo })
                    : t('ideas.undoUsedUp')
                }
              </button>
            )}

            <IdeaCard
              idea={ideas[currentIndex]}
              onInterested={handleInterested}
              onNotForMe={handleNotForMe}
              onViewDetails={handleViewDetails}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">{t('ideas.noneAvailable')}</p>
          </div>
        )}
      </div>

      {!loadingIdeas && !limitReached && ideas.length > 0 && (
        <div className="mt-6">
          <UsageLimitBox
            plan={profile.plan}
            ideasViewedToday={totalViewed}
            savedIdeasCount={savedIdeasCount}
            projectsThisMonth={usage?.projects_created_count || 0}
          />
        </div>
      )}

      <UpgradeModal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        featureKey={upgradeFeatureKey}
        currentPlan={profile.plan}
      />
    </div>
  );
}
