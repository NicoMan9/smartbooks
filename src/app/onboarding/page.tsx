'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import OnboardingFlow from '@/components/OnboardingFlow';
import type { OnboardingAnswers } from '@/lib/types';

export default function OnboardingPage() {
  const { user, profile, loading, updateProfile } = useAuth();
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace('/login');
      } else if (profile?.onboarding_completed) {
        router.replace('/idee');
      }
    }
  }, [user, profile, loading, router]);

  const handleComplete = async (answers: OnboardingAnswers) => {
    setSaving(true);
    try {
      await updateProfile({
        preferred_categories: answers.preferred_categories,
        goal: answers.goal,
        level: answers.level,
        available_time: answers.available_time,
        onboarding_completed: true,
      });
      router.replace('/idee');
    } catch {
      setSaving(false);
    }
  };

  if (loading || !user || profile?.onboarding_completed) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">Caricamento...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Benvenuto in SmartBooks Ideas!
        </h1>
        <p className="text-lg text-gray-600">
          Rispondi a poche domande per personalizzare le tue idee.
        </p>
      </div>

      {saving ? (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Salvataggio in corso...</p>
        </div>
      ) : (
        <OnboardingFlow onComplete={handleComplete} />
      )}
    </div>
  );
}
