'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import SavedIdeasList from '@/components/SavedIdeasList';
import ProjectCard from '@/components/ProjectCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useTranslation } from '@/contexts/LocaleContext';
import {
  deleteSavedIdea,
  getSavedIdeas,
  SAVED_IDEAS_CHANGED_EVENT,
  updateSavedIdeaStatus,
} from '@/lib/saved-ideas-storage';
import type { SavedIdea, Project, IdeaStatus } from '@/lib/types';

export default function ProgettiPage() {
  const { user, loading, savedIdeasCount, refreshSavedCount } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'ideas' | 'projects'>('ideas');
  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  const loadFromStorage = useCallback(() => {
    setSavedIdeas(getSavedIdeas());

    const storedProjects = localStorage.getItem('smartbooks_projects');
    setProjects(storedProjects ? JSON.parse(storedProjects) : []);
  }, []);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage, savedIdeasCount]);

  useEffect(() => {
    const onSavedIdeasChanged = () => loadFromStorage();
    window.addEventListener(SAVED_IDEAS_CHANGED_EVENT, onSavedIdeasChanged);
    window.addEventListener('focus', loadFromStorage);
    document.addEventListener('visibilitychange', onSavedIdeasChanged);
    return () => {
      window.removeEventListener(SAVED_IDEAS_CHANGED_EVENT, onSavedIdeasChanged);
      window.removeEventListener('focus', loadFromStorage);
      document.removeEventListener('visibilitychange', onSavedIdeasChanged);
    };
  }, [loadFromStorage]);

  const handleChangeStatus = (id: string, status: IdeaStatus) => {
    setSavedIdeas(updateSavedIdeaStatus(id, status));
  };

  const handleDeleteIdea = useCallback(
    (id: string) => {
      setSavedIdeas(deleteSavedIdea(id));
      refreshSavedCount();
    },
    [refreshSavedCount]
  );

  const handleViewIdea = (ideaId: string) => router.push(`/idee/${ideaId}`);
  const handleCreateProject = (ideaId: string) => router.push(`/crea-progetto/${ideaId}`);
  const handleOpenProject = (projectId: string) => router.push(`/progetti/${projectId}`);

  const handleChangeProjectStatus = (projectId: string, status: string) => {
    const updated = projects.map((p) =>
      p.id === projectId ? { ...p, status: status as Project['status'] } : p
    );
    setProjects(updated);
    localStorage.setItem('smartbooks_projects', JSON.stringify(updated));
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  const hasContent = savedIdeas.length > 0 || projects.length > 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{t('projects.title')}</h1>

      {!hasContent ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <p className="text-xl font-semibold text-gray-900 mb-2">{t('projects.emptyTitle')}</p>
          <p className="text-gray-600 mb-6">{t('projects.emptyBody')}</p>
          <Link
            href="/idee"
            className="inline-block px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
          >
            {t('projects.goToIdeas')}
          </Link>
        </div>
      ) : (
        <>
          <div className="flex mb-6 bg-gray-200 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('ideas')}
              className={`flex-1 py-3 text-base font-medium rounded-lg transition-colors ${
                activeTab === 'ideas' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
              }`}
            >
              {t('projects.tabSaved')} ({savedIdeas.length})
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-1 py-3 text-base font-medium rounded-lg transition-colors ${
                activeTab === 'projects' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
              }`}
            >
              {t('projects.tabProjects')} ({projects.length})
            </button>
          </div>

          {activeTab === 'ideas' ? (
            <>
              {savedIdeas.length > 0 ? (
                <SavedIdeasList
                  savedIdeas={savedIdeas}
                  onChangeStatus={handleChangeStatus}
                  onViewIdea={handleViewIdea}
                  onCreateProject={handleCreateProject}
                  onDelete={handleDeleteIdea}
                />
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">{t('projects.noSavedTab')}</p>
                </div>
              )}
              {savedIdeas.length > 0 && (
                <div className="mt-6">
                  <p className="text-base text-gray-500 mb-3 text-center">{t('projects.whatsappSavedHint2')}</p>
                  <WhatsAppButton
                    message={t('projects.whatsappSavedMessage', { count: savedIdeas.length })}
                    label={t('projects.whatsappSavedLabel')}
                  />
                </div>
              )}
            </>
          ) : (
            <>
              {projects.length > 0 ? (
                <div className="space-y-4">
                  {projects.map((project) => {
                    const relatedSavedIdea = savedIdeas.find((s) => s.idea_id === project.idea_id);
                    return (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onChangeStatus={(status) => handleChangeProjectStatus(project.id, status)}
                        onOpen={handleOpenProject}
                        savedIdea={relatedSavedIdea}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">{t('projects.noProjectsTab')}</p>
                </div>
              )}
              {projects.length > 0 && (
                <div className="mt-6">
                  <p className="text-base text-gray-500 mb-3 text-center">{t('projects.whatsappProjectsHint2')}</p>
                  <WhatsAppButton
                    message={t('projects.whatsappProjectsMessage', { count: projects.length })}
                    label={t('projects.whatsappProjectsLabel')}
                  />
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
