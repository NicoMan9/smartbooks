'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { supabase, supabaseUrl } from '@/lib/supabase';
import { UserProfile, UsageLimit } from '@/lib/types';
import { User, Session } from '@supabase/supabase-js';

const STORAGE_KEYS = {
  user: 'smartbooks_user',
  profile: 'smartbooks_profile',
  usage: 'smartbooks_usage',
  savedIdeas: 'smartbooks_saved_ideas',
  projects: 'smartbooks_projects',
};

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  usage: UsageLimit | null;
  savedIdeasCount: number;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  refreshUsage: () => Promise<void>;
  refreshSavedCount: () => void;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  trackIdeaViewed: () => void;
  trackProjectCreated: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  profile: null,
  usage: null,
  savedIdeasCount: 0,
  loading: true,
  signUp: async () => ({ error: null }),
  signIn: async () => ({ error: null }),
  signOut: async () => {},
  refreshProfile: async () => {},
  refreshUsage: async () => {},
  refreshSavedCount: () => {},
  updateProfile: async () => {},
  trackIdeaViewed: () => {},
  trackProjectCreated: () => {},
});

const isDemoMode = !supabaseUrl || supabaseUrl === 'your-supabase-url';

const DEMO_USER: User = {
  id: 'demo-user-id',
  email: 'demo@smartbooks.app',
  app_metadata: {},
  user_metadata: { full_name: 'Demo User' },
  aud: 'authenticated',
  created_at: new Date().toISOString(),
} as User;

const DEMO_PROFILE: UserProfile = {
  id: 'demo-user-id',
  email: 'demo@smartbooks.app',
  full_name: 'Demo User',
  plan: 'base',
  onboarding_completed: false,
  preferred_categories: [],
  goal: '',
  level: '',
  available_time: '',
  language: 'it',
  created_at: new Date().toISOString(),
};

function freshUsage(): UsageLimit {
  return {
    id: 'demo-usage-id',
    user_id: 'demo-user-id',
    date: new Date().toISOString().split('T')[0],
    ideas_viewed_count: 0,
    month: new Date().toISOString().slice(0, 7),
    projects_created_count: 0,
  };
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [usage, setUsage] = useState<UsageLimit | null>(null);
  const [savedIdeasCount, setSavedIdeasCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    if (isDemoMode) {
      const stored = localStorage.getItem(STORAGE_KEYS.profile);
      if (stored) {
        setProfile(JSON.parse(stored));
      } else {
        setProfile(DEMO_PROFILE);
        localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(DEMO_PROFILE));
      }
      return;
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (!error && data) setProfile(data as UserProfile);
  };

  const fetchUsage = async (userId: string) => {
    if (isDemoMode) {
      const stored = localStorage.getItem(STORAGE_KEYS.usage);
      if (stored) {
        const parsed = JSON.parse(stored) as UsageLimit;
        const today = new Date().toISOString().split('T')[0];
        if (parsed.date !== today) {
          const reset = { ...freshUsage(), projects_created_count: parsed.month === new Date().toISOString().slice(0, 7) ? parsed.projects_created_count : 0 };
          localStorage.setItem(STORAGE_KEYS.usage, JSON.stringify(reset));
          setUsage(reset);
        } else {
          setUsage(parsed);
        }
      } else {
        const u = freshUsage();
        localStorage.setItem(STORAGE_KEYS.usage, JSON.stringify(u));
        setUsage(u);
      }
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('usage_limits')
      .select('*')
      .eq('user_id', userId)
      .eq('date', today)
      .single();
    if (!error && data) {
      setUsage(data as UsageLimit);
    } else {
      const { data: newUsage } = await supabase
        .from('usage_limits')
        .insert({ user_id: userId })
        .select()
        .single();
      if (newUsage) setUsage(newUsage as UsageLimit);
    }
  };

  const syncSavedCount = useCallback(() => {
    if (isDemoMode) {
      const stored = localStorage.getItem(STORAGE_KEYS.savedIdeas);
      setSavedIdeasCount(stored ? JSON.parse(stored).length : 0);
    }
  }, []);

  const fetchSavedIdeasCount = async (userId: string) => {
    if (isDemoMode) {
      syncSavedCount();
      return;
    }
    const { count, error } = await supabase
      .from('saved_ideas')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);
    if (!error && count !== null) setSavedIdeasCount(count);
  };

  useEffect(() => {
    if (isDemoMode) {
      const stored = localStorage.getItem(STORAGE_KEYS.user);
      if (stored) {
        setUser(DEMO_USER);
        fetchProfile(DEMO_USER.id);
        fetchUsage(DEMO_USER.id);
        fetchSavedIdeasCount(DEMO_USER.id);
      }
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
        fetchUsage(session.user.id);
        fetchSavedIdeasCount(session.user.id);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          await fetchProfile(session.user.id);
          await fetchUsage(session.user.id);
          await fetchSavedIdeasCount(session.user.id);
        } else {
          setProfile(null);
          setUsage(null);
          setSavedIdeasCount(0);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    if (isDemoMode) {
      const demoProfile = { ...DEMO_PROFILE, email, full_name: fullName };
      const u = freshUsage();
      setUser({ ...DEMO_USER, email } as User);
      setProfile(demoProfile);
      setUsage(u);
      setSavedIdeasCount(0);
      localStorage.setItem(STORAGE_KEYS.user, 'true');
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(demoProfile));
      localStorage.setItem(STORAGE_KEYS.usage, JSON.stringify(u));
      return { error: null };
    }
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    if (isDemoMode) {
      const stored = localStorage.getItem(STORAGE_KEYS.profile);
      const demoProfile = stored ? JSON.parse(stored) : { ...DEMO_PROFILE, email };
      setUser({ ...DEMO_USER, email } as User);
      setProfile(demoProfile);
      localStorage.setItem(STORAGE_KEYS.user, 'true');
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(demoProfile));
      await fetchUsage(DEMO_USER.id);
      syncSavedCount();
      return { error: null };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signOut = async () => {
    if (isDemoMode) {
      setUser(null);
      setProfile(null);
      setUsage(null);
      setSavedIdeasCount(0);
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
    setUsage(null);
    setSavedIdeasCount(0);
  };

  const refreshProfile = async () => { if (user) await fetchProfile(user.id); };
  const refreshUsage = async () => { if (user) await fetchUsage(user.id); };
  const refreshSavedCount = () => syncSavedCount();

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    if (isDemoMode) {
      const updatedProfile = { ...profile, ...updates } as UserProfile;
      setProfile(updatedProfile);
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(updatedProfile));
      return;
    }
    const { error } = await supabase.from('profiles').update(updates).eq('id', user.id);
    if (!error) setProfile((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const trackIdeaViewed = useCallback(() => {
    setUsage((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ideas_viewed_count: prev.ideas_viewed_count + 1 };
      if (isDemoMode) localStorage.setItem(STORAGE_KEYS.usage, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const trackProjectCreated = useCallback(() => {
    setUsage((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, projects_created_count: prev.projects_created_count + 1 };
      if (isDemoMode) localStorage.setItem(STORAGE_KEYS.usage, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user, session, profile, usage, savedIdeasCount, loading,
        signUp, signIn, signOut, refreshProfile, refreshUsage, refreshSavedCount,
        updateProfile, trackIdeaViewed, trackProjectCreated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
