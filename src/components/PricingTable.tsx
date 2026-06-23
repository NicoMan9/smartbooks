'use client';

import { PlanType } from '@/lib/types';

interface PricingTableProps {
  currentPlan?: PlanType;
  onSelectPlan: (plan: PlanType) => void;
}

interface PlanColumn {
  key: PlanType;
  name: string;
  price: string;
  yearlyNote?: string;
  features: string[];
  cta: string;
  highlight: boolean;
  accentClass: string;
}

const PLANS: PlanColumn[] = [
  {
    key: 'base',
    name: 'SmartBooks Base',
    price: 'Incluso',
    features: [
      '2 idee al giorno',
      '5 idee salvate al mese',
      '1 progetto al mese',
      'Fattibilità base',
    ],
    cta: 'Continua con Base',
    highlight: false,
    accentClass: '',
  },
  {
    key: 'creator',
    name: 'SmartBooks Creator',
    price: '€4,99/mese',
    yearlyNote: 'oppure €49/anno',
    features: [
      '5 idee al giorno',
      '20 idee salvate al mese',
      '2 progetti al mese',
      'Analisi completa',
      'Strutture e titoli alternativi',
      'Suggerimenti differenziazione',
      'Idee per copertina',
      '1 "torna indietro" al giorno',
    ],
    cta: 'Passa a Creator',
    highlight: true,
    accentClass: 'border-blue-500 ring-2 ring-blue-500',
  },
  {
    key: 'studio',
    name: 'SmartBooks Studio',
    price: '€19,99/mese',
    yearlyNote: 'oppure €199/anno',
    features: [
      'Idee illimitate',
      'Idee salvate illimitate',
      '5 progetti al mese',
      'Analisi avanzata',
      'Serie e collane',
      'KDP pack completo',
      'Valutazione idee proprie',
      'Piano operativo',
      '3 "torna indietro" al giorno',
    ],
    cta: 'Passa a Studio',
    highlight: false,
    accentClass: 'border-purple-300',
  },
];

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

export default function PricingTable({
  currentPlan,
  onSelectPlan,
}: PricingTableProps) {
  return (
    <div className="space-y-6">
      {PLANS.map((plan) => {
        const isCurrent = currentPlan === plan.key;

        return (
          <div
            key={plan.key}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center relative ${plan.accentClass}`}
          >
            {plan.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                Più popolare
              </div>
            )}

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {plan.name}
            </h3>

            <div className="mb-1">
              <span className="text-3xl font-bold text-gray-900">
                {plan.price}
              </span>
            </div>
            {plan.yearlyNote ? (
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
                Il tuo piano attuale
              </div>
            ) : (
              <button
                onClick={() => onSelectPlan(plan.key)}
                className={`w-full py-4 px-6 text-lg font-semibold rounded-xl transition-colors ${
                  plan.highlight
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
