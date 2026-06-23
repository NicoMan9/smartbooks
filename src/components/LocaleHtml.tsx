'use client';

import { useEffect } from 'react';
import { useTranslation } from '@/contexts/LocaleContext';

export default function LocaleHtml() {
  const { locale } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
