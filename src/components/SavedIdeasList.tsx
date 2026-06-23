'use client';

import { useState } from 'react';
import { SavedIdea, IdeaStatus } from '@/lib/types';

interface SavedIdeasListProps {
  savedIdeas: SavedIdea[];
  onChangeStatus: (id: string, status: IdeaStatus) => void;
  onViewIdea: (ideaId: string) => void;
  onCreateProject: (ideaId: string) => void;
  onDelete: (id: string) => void;
}

const STATUS_CONFIG: Record<IdeaStatus, { label: string; className: string }> = {
  saved: { label: 'Idea salvata', className: 'bg-gray-100 text-gray-700' },
  to_evaluate: { label: 'Da valutare', className: 'bg-amber-100 text-amber-700' },
  project_created: { label: 'Progetto creato', className: 'bg-blue-100 text-blue-700' },
  writing: { label: 'In scrittura', className: 'bg-purple-100 text-purple-700' },
  ready_to_publish: { label: 'Pronto per pubblicazione', className: 'bg-emerald-100 text-emerald-700' },
  published: { label: 'Pubblicato', className: 'bg-green-100 text-green-700' },
};

const ALL_STATUSES: IdeaStatus[] = [
  'saved',
  'to_evaluate',
  'project_created',
  'writing',
  'ready_to_publish',
  'published',
];

export default function SavedIdeasList({
  savedIdeas,
  onChangeStatus,
  onViewIdea,
  onCreateProject,
  onDelete,
}: SavedIdeasListProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (savedIdeas.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-lg text-gray-500">
          Non hai ancora salvato nessuna idea.
        </p>
        <p className="text-lg text-gray-400 mt-2">
          Esplora le idee e salva quelle che ti interessano!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {savedIdeas.map((savedIdea) => {
        const statusConfig = STATUS_CONFIG[savedIdea.status];

        return (
          <div
            key={savedIdea.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-lg font-bold text-gray-900 leading-snug">
                {savedIdea.idea?.title ?? 'Idea'}
              </h3>
              <button
                onClick={() => setConfirmDeleteId(savedIdea.id)}
                className="shrink-0 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Elimina"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            {confirmDeleteId === savedIdea.id && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-base text-red-800 mb-3">
                  Vuoi davvero eliminare questa idea?
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      onDelete(savedIdea.id);
                      setConfirmDeleteId(null);
                    }}
                    className="flex-1 py-2.5 text-base font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
                  >
                    Elimina
                  </button>
                  <button
                    onClick={() => setConfirmDeleteId(null)}
                    className="flex-1 py-2.5 text-base font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    Annulla
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-sm font-semibold px-3 py-1 rounded-full ${statusConfig.className}`}
              >
                {statusConfig.label}
              </span>
              <select
                value={savedIdea.status}
                onChange={(e) =>
                  onChangeStatus(savedIdea.id, e.target.value as IdeaStatus)
                }
                className="text-sm py-1.5 px-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_CONFIG[s].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => onViewIdea(savedIdea.idea_id)}
                className="flex-1 py-3 text-base font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-xl transition-colors text-center"
              >
                Vedi idea
              </button>
              <button
                onClick={() => onCreateProject(savedIdea.idea_id)}
                className="flex-1 py-3 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors text-center"
              >
                Crea progetto
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
