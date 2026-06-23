'use client';

import { use, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProjectGeneratorResult from '@/components/ProjectGeneratorResult';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useTranslation } from '@/contexts/LocaleContext';
import type { Project } from '@/lib/types';

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, profile, loading } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [user, loading, router]);

  useEffect(() => {
    const stored = localStorage.getItem('smartbooks_projects');
    if (stored) {
      const projects: Project[] = JSON.parse(stored);
      setProject(projects.find((p) => p.id === id) || null);
    }
  }, [id]);

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">{t('common.loading')}</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <p className="text-lg text-gray-500">{t('projects.notFound')}</p>
          <button onClick={() => router.push('/progetti')} className="mt-4 text-blue-600 font-medium text-lg">
            {t('projects.backToProjects')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h1>
      <p className="text-gray-600 mb-6">{project.ideal_audience}</p>

      <ProjectGeneratorResult project={project} userPlan={profile.plan} />

      <div className="mt-6 space-y-3">
        <p className="text-base text-gray-500 text-center">{t('projects.whatsappDetailHint')}</p>
        <WhatsAppButton
          message={t('projects.whatsappDetailMessage', { title: project.title, audience: project.ideal_audience })}
          label={t('projects.whatsappDetailLabel')}
        />

        <button
          onClick={() => router.push('/progetti')}
          className="w-full py-3 text-base text-gray-500 hover:text-gray-700 transition-colors"
        >
          &larr; {t('projects.backToProjects')}
        </button>
      </div>
    </div>
  );
}
