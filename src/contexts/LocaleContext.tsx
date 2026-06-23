'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, type Locale } from '@/lib/i18n/types';
import { translate } from '@/lib/i18n/translations';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => Promise<void>;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: DEFAULT_LOCALE,
  setLocale: async () => {},
  t: (key) => key,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { profile, updateProfile } = useAuth();
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (stored === 'it' || stored === 'en') {
      setLocaleState(stored);
    }
  }, []);

  useEffect(() => {
    if (profile?.language === 'it' || profile?.language === 'en') {
      setLocaleState(profile.language);
      localStorage.setItem(LOCALE_STORAGE_KEY, profile.language);
    }
  }, [profile?.language]);

  const setLocale = useCallback(
    async (nextLocale: Locale) => {
      setLocaleState(nextLocale);
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      await updateProfile({ language: nextLocale });
    },
    [updateProfile]
  );

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars),
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useTranslation() {
  return useContext(LocaleContext);
}
