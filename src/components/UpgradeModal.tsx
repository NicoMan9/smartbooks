'use client';

import { PlanType } from '@/lib/types';
import Link from 'next/link';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  currentPlan: PlanType;
}

const NEXT_PLAN: Record<PlanType, string> = {
  base: 'Creator',
  creator: 'Studio',
  studio: 'Studio',
};

export default function UpgradeModal({
  isOpen,
  onClose,
  feature,
  currentPlan,
}: UpgradeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-amber-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Hai raggiunto il limite del tuo piano
          </h2>
          <p className="text-lg text-gray-600">
            Per utilizzare <span className="font-semibold">{feature}</span>,
            passa al piano{' '}
            <span className="font-semibold text-blue-600">
              {NEXT_PLAN[currentPlan]}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/pricing"
            className="block w-full py-4 px-8 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors text-center"
          >
            Vedi i piani
          </Link>
          <button
            onClick={onClose}
            className="w-full py-4 px-8 text-lg font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-xl transition-colors"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}
