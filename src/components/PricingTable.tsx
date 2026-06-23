'use client';

import { PlanType } from '@/lib/types';
import { useTranslation } from '@/contexts/LocaleContext';
import { en, it } from '@/lib/i18n/translations';

interface PricingTableProps {
  currentPlan?: PlanType;
  onSelectPlan: (plan: PlanType) => void;
}

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function PricingTable({ currentPlan, onSelectPlan }: PricingTableProps) {
  const { t, locale } = useTranslation();
  const plansDict = locale === 'en' ? en.pricing.plans : it.pricing.plans;

  const planMeta: Record<PlanType, { highlight: boolean; accentClass: string }> = {
    base: { highlight: false, accentClass: '' },
    creator: { highlight: true, accentClass: 'border-blue-500 ring-2 ring-blue-500' },
    studio: { highlight: false, accentClass: 'border-purple-300' },
  };

  return (
    <div className="space-y-6">
      {(Object.keys(plansDict) as PlanType[]).map((key) => {
        const plan = plansDict[key];
        const { highlight, accentClass } = planMeta[key];
        const isCurrent = currentPlan === key;

        return (
          <div
            key={key}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center relative ${accentClass}`}
          >
            {highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                {t('common.mostPopular')}
              </div>
            )}

            <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>

            <div className="mb-1">
              <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
            </div>
            {'yearlyNote' in plan && plan.yearlyNote ? (
              <p className="text-sm text-gray-500 mb-5">{plan.yearlyNote}</p>
            ) : (
              <div className="mb-5" />
            )}

            <ul className="space-y-2.5 mb-6 text-left max-w-xs mx-auto">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckIcon />
                  <span className="text-base text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            {isCurrent ? (
              <div className="py-4 px-6 text-lg font-semibold text-gray-500 bg-gray-100 rounded-xl">
                {t('common.currentPlan')}
              </div>
            ) : (
              <button
                onClick={() => onSelectPlan(key)}
                className={`w-full py-4 px-6 text-lg font-semibold rounded-xl transition-colors ${
                  highlight
                    ? 'text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    : 'text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                }`}
              >
                {plan.cta}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
