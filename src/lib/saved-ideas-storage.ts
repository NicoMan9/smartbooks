import type { Idea, IdeaStatus, SavedIdea } from '@/lib/types';

export const SAVED_IDEAS_KEY = 'smartbooks_saved_ideas';
export const SAVED_IDEAS_CHANGED_EVENT = 'smartbooks:saved-ideas-changed';

export function getSavedIdeas(): SavedIdea[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(SAVED_IDEAS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function isIdeaSaved(ideaId: string): boolean {
  return getSavedIdeas().some((s) => s.idea_id === ideaId);
}

export function saveIdea(idea: Idea, userId?: string): SavedIdea | null {
  const savedIdeas = getSavedIdeas();
  if (savedIdeas.some((s) => s.idea_id === idea.id)) {
    return savedIdeas.find((s) => s.idea_id === idea.id) ?? null;
  }

  const entry: SavedIdea = {
    id: crypto.randomUUID(),
    user_id: userId ?? '',
    idea_id: idea.id,
    idea,
    status: 'saved',
    saved_at: new Date().toISOString(),
  };

  savedIdeas.push(entry);
  localStorage.setItem(SAVED_IDEAS_KEY, JSON.stringify(savedIdeas));
  notifySavedIdeasChanged();
  return entry;
}

export function updateSavedIdeaStatus(id: string, status: IdeaStatus): SavedIdea[] {
  const updated = getSavedIdeas().map((s) => (s.id === id ? { ...s, status } : s));
  localStorage.setItem(SAVED_IDEAS_KEY, JSON.stringify(updated));
  notifySavedIdeasChanged();
  return updated;
}

export function deleteSavedIdea(id: string): SavedIdea[] {
  const updated = getSavedIdeas().filter((s) => s.id !== id);
  localStorage.setItem(SAVED_IDEAS_KEY, JSON.stringify(updated));
  notifySavedIdeasChanged();
  return updated;
}

export function findSavedIdeaByIdeaId(ideaId: string): SavedIdea | undefined {
  return getSavedIdeas().find((s) => s.idea_id === ideaId);
}

export function notifySavedIdeasChanged(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(SAVED_IDEAS_CHANGED_EVENT));
}
