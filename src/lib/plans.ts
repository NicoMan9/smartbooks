import { PlanType, PlanConfig } from './types';

export const PLAN_CONFIGS: Record<PlanType, PlanConfig> = {
  base: {
    name: 'base',
    displayName: 'Base',
    price: 'Incluso',
    maxIdeasPerDay: 2,
    maxSavedIdeas: 5,
    maxProjectsPerMonth: 1,
    features: [
      '2 idee al giorno',
      '5 idee salvate al mese',
      '1 progetto al mese',
      'Fattibilità base',
    ],
    cta: 'Continua con Base',
  },
  creator: {
    name: 'creator',
    displayName: 'Creator',
    price: '€4,99/mese',
    yearlyPrice: '€49/anno',
    maxIdeasPerDay: 5,
    maxSavedIdeas: 20,
    maxProjectsPerMonth: 2,
    features: [
      '5 idee al giorno',
      '20 idee salvate al mese',
      '2 progetti al mese',
      'Analisi completa',
      'Strutture e titoli alternativi',
      'Suggerimenti differenziazione',
      'Idee per copertina',
      '1 "torna indietro" al giorno',
    ],
    cta: 'Passa a Creator',
    highlighted: true,
  },
  studio: {
    name: 'studio',
    displayName: 'Studio',
    price: '€19,99/mese',
    yearlyPrice: '€199/anno',
    maxIdeasPerDay: Infinity,
    maxSavedIdeas: Infinity,
    maxProjectsPerMonth: 5,
    features: [
      'Idee illimitate',
      'Idee salvate illimitate',
      '5 progetti al mese',
      'Analisi avanzata',
      'Serie e collane',
      'KDP pack completo',
      'Valutazione idee proprie',
      'Piano operativo',
      '3 "torna indietro" al giorno',
    ],
    cta: 'Passa a Studio',
  },
};

export const PLAN_LIMITS: Record<PlanType, {
  maxIdeasPerDay: number;
  maxSavedIdeas: number;
  maxProjectsPerMonth: number;
  maxUndoPerDay: number;
}> = {
  base: {
    maxIdeasPerDay: 2,
    maxSavedIdeas: 5,
    maxProjectsPerMonth: 1,
    maxUndoPerDay: 0,
  },
  creator: {
    maxIdeasPerDay: 5,
    maxSavedIdeas: 20,
    maxProjectsPerMonth: 2,
    maxUndoPerDay: 1,
  },
  studio: {
    maxIdeasPerDay: Infinity,
    maxSavedIdeas: Infinity,
    maxProjectsPerMonth: 5,
    maxUndoPerDay: 3,
  },
};
