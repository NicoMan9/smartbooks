'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import FeasibilityScore from '@/components/FeasibilityScore';
import PricingTable from '@/components/PricingTable';
import WhatsAppButton from '@/components/WhatsAppButton';
import { evaluateUserIdea } from '@/lib/mock-ai';
import type { Idea, PlanType } from '@/lib/types';

const CATEGORIES = [
  'Storie per bambini',
  'Emozioni bambini',
  'Educazione finanziaria per bambini',
  'Attività per famiglie',
  'Self-help semplice',
  'Crescita personale',
  'Business base',
  'Produttività',
  'Abitudini',
  'Libretti educativi',
  'Altro',
];

export default function LaTuaIdeaPage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [audience, setAudience] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState<Idea | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category) return;

    setEvaluating(true);
    const evaluated = evaluateUserIdea({ title, category, audience: audience || undefined }, profile!.plan);
    setResult(evaluated);
    setEvaluating(false);
  };

  const handleCreateProject = () => {
    if (!result) return;
    const savedIdeas = JSON.parse(localStorage.getItem('smartbooks_saved_ideas') || '[]');
    const alreadySaved = savedIdeas.some((s: { idea_id: string }) => s.idea_id === result.id);

    if (!alreadySaved) {
      savedIdeas.push({
        id: crypto.randomUUID(),
        user_id: user?.id,
        idea_id: result.id,
        idea: result,
        status: 'saved',
        saved_at: new Date().toISOString(),
      });
      localStorage.setItem('smartbooks_saved_ideas', JSON.stringify(savedIdeas));
    }

    router.push(`/crea-progetto/${result.id}`);
  };

  const handleSelectPlan = (plan: PlanType) => {
    router.push('/pricing');
  };

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">Caricamento...</p>
      </div>
    );
  }

  if (profile.plan !== 'studio') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Valuta la tua idea
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Questa funzione è disponibile nel piano Studio
          </p>
          <p className="text-gray-500 mb-8">
            Inserisci la tua idea e ricevi una valutazione completa con punteggi,
            rischi e suggerimenti per migliorarla.
          </p>
          <PricingTable currentPlan={profile.plan} onSelectPlan={handleSelectPlan} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Valuta la tua idea</h1>
      <p className="text-gray-600 mb-6">
        Descrivi la tua idea e riceverai una valutazione completa.
      </p>

      {!result ? (
        <form onSubmit={handleEvaluate} className="space-y-5">
          <div>
            <label htmlFor="title" className="block text-base font-medium text-gray-700 mb-1">
              Titolo o descrizione dell&apos;idea
            </label>
            <textarea
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              placeholder="Descrivi la tua idea per un libretto..."
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-base font-medium text-gray-700 mb-1">
              Categoria
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="">Seleziona una categoria</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="audience" className="block text-base font-medium text-gray-700 mb-1">
              Pubblico (opzionale)
            </label>
            <input
              id="audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Es. mamme lavoratrici, studenti universitari..."
            />
          </div>

          <button
            type="submit"
            disabled={evaluating || !title.trim() || !category}
            className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {evaluating ? 'Valutazione in corso...' : 'Valuta la mia idea'}
          </button>
        </form>
      ) : (
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full">
                {result.category}
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-4">{result.title}</h2>

            <div className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">Pubblico ideale</h3>
                <p className="text-gray-600">{result.ideal_audience}</p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">Perché potrebbe funzionare</h3>
                <p className="text-gray-600">{result.why_it_could_work}</p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">Rischi</h3>
                <p className="text-gray-600">{result.risks}</p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">Come renderla più forte</h3>
                <p className="text-gray-600">{result.how_to_improve}</p>
              </div>

              <FeasibilityScore idea={result} />
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleCreateProject}
              className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Crea progetto da questa idea
            </button>

            <WhatsAppButton
              message={`Ciao SmartBooks! Ho valutato la mia idea "${result.title}" (fattibilità: ${result.feasibility_score}/100) e vorrei un vostro parere. Potete aiutarmi a capire se vale la pena svilupparla?`}
              label="Parlane con SmartBooks su WhatsApp"
            />

            <button
              onClick={() => setResult(null)}
              className="w-full py-3 text-base text-gray-500 hover:text-gray-700 transition-colors"
            >
              Valuta un&apos;altra idea
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
