import type { Locale } from './i18n/types';

export type PlanType = 'base' | 'creator' | 'studio';
export type Potential = 'high' | 'medium' | 'low';
export type Difficulty = 'easy' | 'medium' | 'advanced';
export type IdeaStatus = 'saved' | 'to_evaluate' | 'project_created' | 'writing' | 'ready_to_publish' | 'published';
export type ProjectStatus = 'draft' | 'in_progress' | 'completed';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  plan: PlanType;
  onboarding_completed: boolean;
  preferred_categories: string[];
  goal: string;
  level: string;
  available_time: string;
  language?: Locale;
  created_at: string;
}

export interface Idea {
  id: string;
  title: string;
  category: string;
  ideal_audience: string;
  short_reason: string;
  full_reason: string;
  why_it_could_work: string;
  risks: string;
  how_to_improve: string;
  potential: Potential;
  difficulty: Difficulty;
  feasibility_score: number;
  audience_score: number;
  problem_score: number;
  creation_score: number;
  differentiation_score: number;
  series_score: number;
  cover_color?: string;
  cover_emoji?: string;
  created_at: string;
}

export interface SavedIdea {
  id: string;
  user_id: string;
  idea_id: string;
  idea?: Idea;
  status: IdeaStatus;
  saved_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  idea_id: string;
  title: string;
  ideal_audience: string;
  promise: string;
  structure: string;
  page_by_page_outline: string;
  writing_style: string;
  cover_ideas: string;
  alternative_titles: string[];
  differentiation_strategy: string;
  risks: string;
  series_ideas: string;
  amazon_description: string;
  keywords: string[];
  image_prompts: string[];
  action_plan: string;
  next_step: string;
  status: ProjectStatus;
  created_at: string;
}

export interface UsageLimit {
  id: string;
  user_id: string;
  date: string;
  ideas_viewed_count: number;
  month: string;
  projects_created_count: number;
}

export interface PlanConfig {
  name: string;
  displayName: string;
  price: string;
  yearlyPrice?: string;
  maxIdeasPerDay: number;
  maxSavedIdeas: number;
  maxProjectsPerMonth: number;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface FeasibilityCriterion {
  name: string;
  weight: number;
  score: number;
  explanation: string;
}

export interface OnboardingAnswers {
  preferred_categories: string[];
  goal: string;
  level: string;
  available_time: string;
}
