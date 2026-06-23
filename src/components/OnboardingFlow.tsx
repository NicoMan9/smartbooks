'use client';

import { useState } from 'react';
import { OnboardingAnswers } from '@/lib/types';

interface OnboardingFlowProps {
  onComplete: (answers: OnboardingAnswers) => void;
}

interface StepConfig {
  question: string;
  key: keyof OnboardingAnswers;
  options: string[];
  multiSelect: boolean;
}

const STEPS: StepConfig[] = [
  {
    question: 'Che tipo di libretti vuoi creare?',
    key: 'preferred_categories',
    options: [
      'Storie per bambini',
      'Libretti educativi',
      'Self-help',
      'Attività / quiz',
      'Business / formazione',
      'Altro',
    ],
    multiSelect: true,
  },
  {
    question: 'Qual è il tuo obiettivo?',
    key: 'goal',
    options: [
      'Trovare idee',
      'Pubblicare il primo libretto',
      'Creare più libretti',
      'Migliorare idee già esistenti',
    ],
    multiSelect: false,
  },
  {
    question: 'Qual è il tuo livello?',
    key: 'level',
    options: ['Principiante', 'Ho già iniziato', 'Ho già pubblicato'],
    multiSelect: false,
  },
  {
    question: 'Quanto tempo hai?',
    key: 'available_time',
    options: [
      '30 minuti al giorno',
      '1 ora al giorno',
      'Solo weekend',
      'Più tempo disponibile',
    ],
    multiSelect: false,
  },
];

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    preferred_categories: [],
    goal: '',
    level: '',
    available_time: '',
  });

  const current = STEPS[step];

  function isSelected(option: string): boolean {
    if (current.multiSelect) {
      return (answers[current.key] as string[]).includes(option);
    }
    return answers[current.key] === option;
  }

  function toggleOption(option: string) {
    if (current.multiSelect) {
      const arr = answers[current.key] as string[];
      const updated = arr.includes(option)
        ? arr.filter((o) => o !== option)
        : [...arr, option];
      setAnswers({ ...answers, [current.key]: updated });
    } else {
      setAnswers({ ...answers, [current.key]: option });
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
      {/* Progress dots */}
      <div className="flex gap-2 mb-10">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === step
                ? 'bg-blue-600'
                : i < step
                  ? 'bg-blue-300'
                  : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <div className="w-full max-w-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
          {current.question}
        </h1>

        {current.multiSelect && (
          <p className="text-lg text-gray-500 text-center mb-6">
            Puoi selezionare più opzioni
          </p>
        )}

        {/* Options */}
        <div className="grid grid-cols-1 gap-3 mb-8">
          {current.options.map((option) => (
            <button
              key={option}
              onClick={() => toggleOption(option)}
              className={`w-full py-4 px-6 text-lg font-medium rounded-xl border-2 transition-all text-left ${
                isSelected(option)
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-${current.multiSelect ? 'md' : 'full'} border-2 flex items-center justify-center shrink-0 ${
                    isSelected(option)
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300'
                  }`}
                >
                  {isSelected(option) && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </span>
                {option}
              </span>
            </button>
          ))}
        </div>

        {/* Navigation */}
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
            {step === STEPS.length - 1 ? 'Inizia' : 'Continua'}
          </button>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="text-lg text-gray-500 hover:text-gray-700 font-medium py-2 transition-colors"
            >
              ← Indietro
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
