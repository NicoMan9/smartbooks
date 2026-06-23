'use client';

import { use, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProjectGeneratorResult from '@/components/ProjectGeneratorResult';
import UpgradeModal from '@/components/UpgradeModal';
import { SEED_IDEAS } from '@/data/seed-ideas';
import { findSavedIdeaByIdeaId } from '@/lib/saved-ideas-storage';
import { generateProjectFromIdea } from '@/lib/mock-ai';
import { canCreateProject } from '@/lib/usage-limits';
import { useTranslation } from '@/contexts/LocaleContext';
import type { Idea, Project } from '@/lib/types';

export default function CreateProjectPage({ params }: { params: Promise<{ ideaId: string }> }) {
  const { ideaId } = use(params);
  const { user, profile, usage, loading, trackProjectCreated } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [idea, setIdea] = useState<Idea | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [generating, setGenerating] = useState(true);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [projectSaved, setProjectSaved] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [user, loading, router]);

  useEffect(() => {
    const found = SEED_IDEAS.find((i) => i.id === ideaId);
    if (found) {
      setIdea(found);
    } else {
      const savedEntry = findSavedIdeaByIdeaId(ideaId);
      setIdea(savedEntry?.idea ?? null);
    }
  }, [ideaId]);

  useEffect(() => {
    if (!profile || !usage || !idea) return;

    if (!canCreateProject(profile.plan, usage.projects_created_count)) {
      setShowUpgrade(true);
      setGenerating(false);
      return;
    }

    const generate = async () => {
      setGenerating(true);
      const result = await generateProjectFromIdea(idea, profile.plan);
      setProject(result);
      setGenerating(false);
    };

    generate();
  }, [idea, profile, usage]);

  const handleSaveProject = () => {
    if (!project || !user) return;
    const projects = JSON.parse(localStorage.getItem('smartbooks_projects') || '[]');
    projects.push(project);
    localStorage.setItem('smartbooks_projects', JSON.stringify(projects));
    trackProjectCreated();
    setProjectSaved(true);
  };

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <p className="text-lg text-gray-500">{t('ideas.notFound')}</p>
          <button onClick={() => router.push('/idee')} className="mt-4 text-blue-600 font-medium text-lg">
            {t('ideas.backToIdeas')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('createProject.title')}</h1>
      <p className="text-gray-600 mb-6">{t('createProject.fromIdea', { title: idea.title })}</p>

      {generating ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="animate-pulse">
            <p className="text-xl font-semibold text-gray-900 mb-2">{t('createProject.generating')}</p>
            <p className="text-gray-500">{t('createProject.generatingHint')}</p>
          </div>
        </div>
      ) : project ? (
        <div>
          <ProjectGeneratorResult project={project} userPlan={profile.plan} />
          <div className="mt-6 space-y-3">
            <button
              onClick={handleSaveProject}
              disabled={projectSaved}
              className={`w-full py-4 text-lg font-semibold rounded-xl transition-colors ${
                projectSaved
                  ? 'bg-green-50 text-green-700 border-2 border-green-500 cursor-default'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {projectSaved ? t('createProject.saved') : t('createProject.save')}
            </button>
            <button
              onClick={() => router.push('/progetti')}
              className="w-full py-3 text-base text-gray-500 hover:text-gray-700 transition-colors"
            >
              {t('projects.goToProjects')}
            </button>
          </div>
        </div>
      ) : null}

      <UpgradeModal
        isOpen={showUpgrade}
        onClose={() => { setShowUpgrade(false); router.push('/progetti'); }}
        featureKey="upgrade.features.createMoreProjects"
        currentPlan={profile.plan}
      />
    </div>
  );
}
