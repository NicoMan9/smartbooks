'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AccountUsagePanel from '@/components/AccountUsagePanel';
import PlanBadge from '@/components/PlanBadge';

const ALL_CATEGORIES = [
  'Storie per bambini',
  'Libretti educativi',
  'Self-help',
  'Attività / quiz',
  'Business / formazione',
  'Emozioni bambini',
  'Educazione finanziaria per bambini',
  'Attività per famiglie',
  'Crescita personale',
  'Produttività',
  'Abitudini',
  'Cucina e ricette',
  'Fitness e benessere',
  'Viaggi e avventure',
  'Arte e creatività',
  'Lingue straniere',
  'Tecnologia semplice',
  'Giardinaggio',
  'Animali e natura',
  'Altro',
];

export default function AccountPage() {
  const { user, profile, usage, loading, signOut, savedIdeasCount, updateProfile } = useAuth();
  const router = useRouter();
  const [editingCategories, setEditingCategories] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (profile) {
      setSelectedCategories(profile.preferred_categories || []);
    }
  }, [profile]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSaveCategories = async () => {
    setSaving(true);
    await updateProfile({ preferred_categories: selectedCategories });
    setSaving(false);
    setEditingCategories(false);
  };

  const handleLogout = async () => {
    await signOut();
    router.replace('/login');
  };

  if (loading || !user || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">Caricamento...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Il tuo account</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{profile.full_name}</h2>
            <p className="text-gray-500">{profile.email}</p>
          </div>
          <PlanBadge plan={profile.plan} />
        </div>
      </div>

      <AccountUsagePanel
        profile={profile}
        usage={{
          ideasViewedToday: usage?.ideas_viewed_count || 0,
          savedIdeasCount,
          projectsThisMonth: usage?.projects_created_count || 0,
        }}
      />

      <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Categorie di interesse</h3>
          {!editingCategories && (
            <button
              onClick={() => setEditingCategories(true)}
              className="text-blue-600 font-medium text-base hover:text-blue-700 transition-colors"
            >
              Modifica
            </button>
          )}
        </div>

        {editingCategories ? (
          <>
            <p className="text-base text-gray-500 mb-4">
              Seleziona le categorie che ti interessano. Le idee giornaliere saranno personalizzate in base alle tue scelte.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`py-3 px-4 text-base font-medium rounded-xl border-2 transition-all text-left ${
                    selectedCategories.includes(cat)
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                        selectedCategories.includes(cat)
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedCategories.includes(cat) && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    {cat}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSaveCategories}
                disabled={saving || selectedCategories.length === 0}
                className="flex-1 py-3 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-xl transition-colors"
              >
                {saving ? 'Salvataggio...' : 'Salva preferenze'}
              </button>
              <button
                onClick={() => {
                  setSelectedCategories(profile.preferred_categories || []);
                  setEditingCategories(false);
                }}
                className="py-3 px-5 text-base font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                Annulla
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap gap-2">
            {(profile.preferred_categories || []).length > 0 ? (
              profile.preferred_categories.map((cat) => (
                <span
                  key={cat}
                  className="inline-block text-sm font-medium px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full"
                >
                  {cat}
                </span>
              ))
            ) : (
              <p className="text-base text-gray-400">Nessuna categoria selezionata</p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3">
        <Link
          href="/pricing"
          className="block w-full py-4 text-lg font-semibold text-center text-blue-600 bg-white border-2 border-blue-600 rounded-xl hover:bg-blue-50 transition-colors"
        >
          {profile.plan === 'studio' ? 'Gestisci piano' : 'Passa a un piano superiore'}
        </Link>

        <button
          onClick={handleLogout}
          className="w-full py-4 text-lg font-semibold text-red-600 bg-white border-2 border-red-200 rounded-xl hover:bg-red-50 transition-colors"
        >
          Esci dall&apos;account
        </button>
      </div>
    </div>
  );
}
