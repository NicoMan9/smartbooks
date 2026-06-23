'use client';

import { Project, SavedIdea, IdeaStatus } from '@/lib/types';
import { useTranslation } from '@/contexts/LocaleContext';
import { getIdeaStatusLabel } from '@/lib/i18n/translations';

interface ProjectCardProps {
  project: Project;
  onChangeStatus?: (status: string) => void;
  onOpen?: (projectId: string) => void;
  savedIdea?: SavedIdea;
}

const ALL_STATUSES: IdeaStatus[] = [
  'saved',
  'to_evaluate',
  'project_created',
  'writing',
  'ready_to_publish',
  'published',
];

export default function ProjectCard({
  project,
  onChangeStatus,
  onOpen,
  savedIdea,
}: ProjectCardProps) {
  const { t, locale } = useTranslation();
  const currentStatus: IdeaStatus = savedIdea?.status ?? 'project_created';
  const promisePreview =
    project.promise.length > 100 ? project.promise.slice(0, 100) + '…' : project.promise;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 w-full">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <h3 className="text-2xl font-bold text-gray-900 flex-1 min-w-0">{project.title}</h3>
        <span className="shrink-0 text-sm font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
          {getIdeaStatusLabel(locale, currentStatus)}
        </span>
      </div>

      <p className="text-lg text-gray-600 mb-2">
        <span className="font-semibold text-gray-700">{t('ideas.audience')}: </span>
        {project.ideal_audience}
      </p>

      <p className="text-lg text-gray-500 mb-5 leading-relaxed">{promisePreview}</p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {onChangeStatus && (
          <select
            value={currentStatus}
            onChange={(e) => onChangeStatus(e.target.value)}
            className="py-3 px-4 text-lg bg-gray-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {ALL_STATUSES.map((s) => (
              <option key={s} value={s}>
                {getIdeaStatusLabel(locale, s)}
              </option>
            ))}
          </select>
        )}

        <button
          onClick={() => onOpen?.(project.id)}
          className="py-3 px-6 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors sm:ml-auto"
        >
          {t('projects.openProject')}
        </button>
      </div>
    </div>
  );
}
