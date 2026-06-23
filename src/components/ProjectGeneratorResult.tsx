'use client';

import { useState } from 'react';
import { Project, PlanType } from '@/lib/types';
import Link from 'next/link';
import { useTranslation } from '@/contexts/LocaleContext';

interface ProjectGeneratorResultProps {
  project: Project;
  userPlan: PlanType;
}

interface Section {
  title: string;
  content: string | string[];
  minPlan: PlanType;
  renderAsPills?: boolean;
}

const PLAN_RANK: Record<PlanType, number> = {
  base: 0,
  creator: 1,
  studio: 2,
};

function hasAccess(userPlan: PlanType, minPlan: PlanType): boolean {
  return PLAN_RANK[userPlan] >= PLAN_RANK[minPlan];
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-5 h-5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function LockedBox() {
  const { t } = useTranslation();
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 flex items-start gap-3">
      <span className="text-2xl">🔒</span>
      <div>
        <p className="text-lg text-gray-700 font-medium">{t('projectSections.lockedStudio')}</p>
        <Link href="/pricing" className="text-blue-600 hover:text-blue-700 text-lg font-medium mt-1 inline-block">
          {t('projectSections.seePlans')}
        </Link>
      </div>
    </div>
  );
}

function CreatorLockedBox() {
  const { t } = useTranslation();
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 flex items-start gap-3">
      <span className="text-2xl">🔒</span>
      <div>
        <p className="text-lg text-gray-700 font-medium">{t('projectSections.lockedCreator')}</p>
        <Link href="/pricing" className="text-blue-600 hover:text-blue-700 text-lg font-medium mt-1 inline-block">
          {t('projectSections.seePlans')}
        </Link>
      </div>
    </div>
  );
}

function CollapsibleSection({
  title,
  content,
  renderAsPills,
  locked,
  lockedLevel,
}: {
  title: string;
  content: string | string[];
  renderAsPills?: boolean;
  locked: boolean;
  lockedLevel?: PlanType;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 px-2 text-left"
      >
        <span className="text-lg font-semibold text-gray-900">{title}</span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="pb-5 px-2">
          {locked ? (
            lockedLevel === 'creator' ? (
              <CreatorLockedBox />
            ) : (
              <LockedBox />
            )
          ) : renderAsPills && Array.isArray(content) ? (
            <div className="flex flex-wrap gap-2">
              {content.map((item, i) => (
                <span
                  key={i}
                  className="bg-blue-50 text-blue-700 text-base font-medium px-4 py-2 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : (
            <div className="text-lg text-gray-600 leading-relaxed whitespace-pre-wrap">
              {Array.isArray(content) ? content.join(', ') : content}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProjectGeneratorResult({
  project,
  userPlan,
}: ProjectGeneratorResultProps) {
  const { t } = useTranslation();

  const sections: Section[] = [
    { title: t('projectSections.title'), content: project.title, minPlan: 'base' },
    { title: t('projectSections.audience'), content: project.ideal_audience, minPlan: 'base' },
    { title: t('projectSections.promise'), content: project.promise, minPlan: 'base' },
    { title: t('projectSections.structure'), content: project.structure, minPlan: 'base' },
    { title: t('projectSections.outline'), content: project.page_by_page_outline, minPlan: 'base' },
    { title: t('projectSections.writingStyle'), content: project.writing_style, minPlan: 'base' },
    { title: t('projectSections.coverIdeas'), content: project.cover_ideas, minPlan: 'creator' },
    { title: t('projectSections.altTitles'), content: project.alternative_titles, minPlan: 'creator', renderAsPills: true },
    { title: t('projectSections.differentiation'), content: project.differentiation_strategy, minPlan: 'creator' },
    { title: t('projectSections.risks'), content: project.risks, minPlan: 'base' },
    { title: t('projectSections.series'), content: project.series_ideas, minPlan: 'creator' },
    { title: t('projectSections.amazon'), content: project.amazon_description, minPlan: 'studio' },
    { title: t('projectSections.keywords'), content: project.keywords, minPlan: 'studio', renderAsPills: true },
    { title: t('projectSections.imagePrompts'), content: project.image_prompts, minPlan: 'studio', renderAsPills: true },
    { title: t('projectSections.actionPlan'), content: project.action_plan, minPlan: 'studio' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 w-full max-w-3xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
        {project.title}
      </h2>
      {project.next_step && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-lg text-blue-700">
            <span className="font-semibold">{t('projectSections.nextStepLabel')} </span>
            {project.next_step}
          </p>
        </div>
      )}

      <div className="divide-y divide-gray-100">
        {sections.map((section) => {
          const locked = !hasAccess(userPlan, section.minPlan);
          return (
            <CollapsibleSection
              key={section.title}
              title={section.title}
              content={section.content}
              renderAsPills={section.renderAsPills}
              locked={locked}
              lockedLevel={section.minPlan}
            />
          );
        })}
      </div>
    </div>
  );
}
