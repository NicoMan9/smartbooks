'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import SavedIdeasList from '@/components/SavedIdeasList';
import ProjectCard from '@/components/ProjectCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import type { SavedIdea, Project, IdeaStatus } from '@/lib/types';

export default function ProgettiPage() {
  const { user, loading, refreshSavedCount } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'ideas' | 'projects'>('ideas');
  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const stored = localStorage.getItem('smartbooks_saved_ideas');
    if (stored) setSavedIdeas(JSON.parse(stored));

    const storedProjects = localStorage.getItem('smartbooks_projects');
    if (storedProjects) setProjects(JSON.parse(storedProjects));
  }, []);

  const handleChangeStatus = (id: string, status: IdeaStatus) => {
    const updated = savedIdeas.map((s) =>
      s.id === id ? { ...s, status } : s
    );
    setSavedIdeas(updated);
    localStorage.setItem('smartbooks_saved_ideas', JSON.stringify(updated));
  };

  const handleDeleteIdea = useCallback((id: string) => {
    const updated = savedIdeas.filter((s) => s.id !== id);
    setSavedIdeas(updated);
    localStorage.setItem('smartbooks_saved_ideas', JSON.stringify(updated));
    refreshSavedCount();
  }, [savedIdeas, refreshSavedCount]);

  const handleViewIdea = (ideaId: string) => {
    router.push(`/idee/${ideaId}`);
  };

  const handleCreateProject = (ideaId: string) => {
    router.push(`/crea-progetto/${ideaId}`);
  };

  const handleOpenProject = (projectId: string) => {
    router.push(`/progetti/${projectId}`);
  };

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
        <p className="text-gray-500 text-lg">Caricamento...</p>
      </div>
    );
  }

  const hasContent = savedIdeas.length > 0 || projects.length > 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">I tuoi progetti</h1>

      {!hasContent ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <p className="text-xl font-semibold text-gray-900 mb-2">
            Non hai ancora salvato idee
          </p>
          <p className="text-gray-600 mb-6">
            Vai alla pagina Idee per iniziare!
          </p>
          <Link
            href="/idee"
            className="inline-block px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
          >
            Vai alle idee
          </Link>
        </div>
      ) : (
        <>
          <div className="flex mb-6 bg-gray-200 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('ideas')}
              className={`flex-1 py-3 text-base font-medium rounded-lg transition-colors ${
                activeTab === 'ideas'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              Idee salvate ({savedIdeas.length})
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-1 py-3 text-base font-medium rounded-lg transition-colors ${
                activeTab === 'projects'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              Progetti ({projects.length})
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
                  <p className="text-gray-500">Nessuna idea salvata ancora.</p>
                </div>
              )}
              {savedIdeas.length > 0 && (
                <div className="mt-6">
                  <p className="text-base text-gray-500 mb-3 text-center">
                    Hai bisogno di aiuto con le tue idee?
                  </p>
                  <WhatsAppButton
                    message={`Ciao SmartBooks! Ho ${savedIdeas.length} idee salvate e vorrei un consiglio per scegliere quella giusta. Potete aiutarmi?`}
                    label="Chiedi consiglio su WhatsApp"
                  />
                </div>
              )}
            </>
          ) : (
            <>
              {projects.length > 0 ? (
                <div className="space-y-4">
                  {projects.map((project) => {
                    const relatedSavedIdea = savedIdeas.find(
                      (s) => s.idea_id === project.idea_id
                    );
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
                  <p className="text-gray-500">Nessun progetto creato ancora.</p>
                </div>
              )}
              {projects.length > 0 && (
                <div className="mt-6">
                  <p className="text-base text-gray-500 mb-3 text-center">
                    Vuoi aiuto per sviluppare il tuo progetto?
                  </p>
                  <WhatsAppButton
                    message={`Ciao SmartBooks! Ho creato ${projects.length} progetti e vorrei un supporto per andare avanti. Potete aiutarmi?`}
                    label="Chiedi supporto su WhatsApp"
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
