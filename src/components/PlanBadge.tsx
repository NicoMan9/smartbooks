import { PlanType } from '@/lib/types';

interface PlanBadgeProps {
  plan: PlanType;
}

const BADGE_CONFIG: Record<PlanType, { label: string; className: string }> = {
  base: {
    label: 'Base',
    className: 'bg-gray-100 text-gray-700',
  },
  creator: {
    label: 'Creator',
    className: 'bg-blue-100 text-blue-700',
  },
  studio: {
    label: 'Studio',
    className: 'bg-purple-100 text-purple-700',
  },
};

export default function PlanBadge({ plan }: PlanBadgeProps) {
  const config = BADGE_CONFIG[plan];

  return (
    <span
      className={`inline-block text-sm font-semibold px-3 py-1 rounded-full ${config.className}`}
    >
      {config.label}
    </span>
  );
}
