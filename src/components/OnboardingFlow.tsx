'use client';

import { useState } from 'react';
import { OnboardingAnswers } from '@/lib/types';
import { useTranslation } from '@/contexts/LocaleContext';
import {
  getOnboardingCategoryValue,
  getOnboardingGoalValue,
  getOnboardingLevelValue,
  getOnboardingTimeValue,
  ONBOARDING_CATEGORY_OPTIONS,
} from '@/lib/i18n/translations';

interface OnboardingFlowProps {
  onComplete: (answers: OnboardingAnswers) => void;
}

type StepKey = 'categories' | 'goal' | 'level' | 'time';

interface StepConfig {
  questionKey: string;
  key: keyof OnboardingAnswers;
  stepKey: StepKey;
  multiSelect: boolean;
}

const STEPS: StepConfig[] = [
  { questionKey: 'onboarding.questions.categories', key: 'preferred_categories', stepKey: 'categories', multiSelect: true },
  { questionKey: 'onboarding.questions.goal', key: 'goal', stepKey: 'goal', multiSelect: false },
  { questionKey: 'onboarding.questions.level', key: 'level', stepKey: 'level', multiSelect: false },
  { questionKey: 'onboarding.questions.time', key: 'available_time', stepKey: 'time', multiSelect: false },
];

const GOAL_KEYS = ['findIdeas', 'publishFirst', 'createMultiple', 'improveExisting'] as const;
const LEVEL_KEYS = ['beginner', 'started', 'published'] as const;
const TIME_KEYS = ['thirtyMin', 'oneHour', 'weekends', 'moreTime'] as const;

function getStepOptions(stepKey: StepKey): { labelKey: string; value: string }[] {
  if (stepKey === 'categories') {
    return ONBOARDING_CATEGORY_OPTIONS.map((key) => ({
      labelKey: `categories.${key}`,
      value: getOnboardingCategoryValue(key),
    }));
  }
  if (stepKey === 'goal') {
    return GOAL_KEYS.map((key) => ({
      labelKey: `onboarding.options.goal.${key}`,
      value: getOnboardingGoalValue(key),
    }));
  }
  if (stepKey === 'level') {
    return LEVEL_KEYS.map((key) => ({
      labelKey: `onboarding.options.level.${key}`,
      value: getOnboardingLevelValue(key),
    }));
  }
  return TIME_KEYS.map((key) => ({
    labelKey: `onboarding.options.time.${key}`,
    value: getOnboardingTimeValue(key),
  }));
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    preferred_categories: [],
    goal: '',
    level: '',
    available_time: '',
  });

  const current = STEPS[step];
  const options = getStepOptions(current.stepKey);

  function isSelected(value: string): boolean {
    if (current.multiSelect) {
      return (answers[current.key] as string[]).includes(value);
    }
    return answers[current.key] === value;
  }

  function toggleOption(value: string) {
    if (current.multiSelect) {
      const arr = answers[current.key] as string[];
      const updated = arr.includes(value)
        ? arr.filter((o) => o !== value)
        : [...arr, value];
      setAnswers({ ...answers, [current.key]: updated });
    } else {
      setAnswers({ ...answers, [current.key]: value });
    }
  }

  function canContinue(): boolean {
    const val = answers[current.key];
    if (Array.isArray(val)) return val.length > 0;
    return val !== '';
  }

  function handleNext() {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-8">
      <div className="flex gap-2 mb-10">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === step ? 'bg-blue-600' : i < step ? 'bg-blue-300' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
          {t(current.questionKey)}
        </h1>

        {current.multiSelect && (
          <p className="text-lg text-gray-500 text-center mb-6">{t('onboarding.multiSelectHint')}</p>
        )}

        <div className="grid grid-cols-1 gap-3 mb-8">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => toggleOption(option.value)}
              className={`w-full py-4 px-6 text-lg font-medium rounded-xl border-2 transition-all text-left ${
                isSelected(option.value)
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-${current.multiSelect ? 'md' : 'full'} border-2 flex items-center justify-center shrink-0 ${
                    isSelected(option.value) ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                  }`}
                >
                  {isSelected(option.value) && (
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                {t(option.labelKey)}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            onClick={handleNext}
            disabled={!canContinue()}
            className={`w-full py-4 px-8 text-lg font-semibold rounded-xl transition-colors ${
              canContinue()
                ? 'text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                : 'text-gray-400 bg-gray-200 cursor-not-allowed'
            }`}
          >
            {step === STEPS.length - 1 ? t('common.start') : t('common.continue')}
          </button>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="text-lg text-gray-500 hover:text-gray-700 font-medium py-2 transition-colors"
            >
              ← {t('common.back')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
