import { PlanType } from './types';
import { PLAN_LIMITS } from './plans';

export function canViewIdea(plan: PlanType, todayViewedCount: number): boolean {
  const limit = PLAN_LIMITS[plan].maxIdeasPerDay;
  return todayViewedCount < limit;
}

export function canSaveIdea(plan: PlanType, totalSavedCount: number): boolean {
  const limit = PLAN_LIMITS[plan].maxSavedIdeas;
  return totalSavedCount < limit;
}

export function canCreateProject(plan: PlanType, monthlyProjectCount: number): boolean {
  const limit = PLAN_LIMITS[plan].maxProjectsPerMonth;
  return monthlyProjectCount < limit;
}

export function canUploadOwnIdea(plan: PlanType): boolean {
  return plan === 'studio';
}

export function getRemainingIdeas(plan: PlanType, todayViewedCount: number): number | 'unlimited' {
  const limit = PLAN_LIMITS[plan].maxIdeasPerDay;
  if (!isFinite(limit)) return 'unlimited';
  return Math.max(0, limit - todayViewedCount);
}

export function getRemainingSaves(plan: PlanType, totalSavedCount: number): number | 'unlimited' {
  const limit = PLAN_LIMITS[plan].maxSavedIdeas;
  if (!isFinite(limit)) return 'unlimited';
  return Math.max(0, limit - totalSavedCount);
}

export function getRemainingProjects(plan: PlanType, monthlyProjectCount: number): number {
  const limit = PLAN_LIMITS[plan].maxProjectsPerMonth;
  return Math.max(0, limit - monthlyProjectCount);
}

export function getUsageSummary(
  plan: PlanType,
  todayViewed: number,
  totalSaved: number,
  monthlyProjects: number,
): {
  ideasToday: string;
  savedIdeas: string;
  projects: string;
} {
  const limits = PLAN_LIMITS[plan];

  const ideasToday = isFinite(limits.maxIdeasPerDay)
    ? `${todayViewed}/${limits.maxIdeasPerDay}`
    : `${todayViewed}/∞`;

  const savedIdeas = isFinite(limits.maxSavedIdeas)
    ? `${totalSaved}/${limits.maxSavedIdeas}`
    : `${totalSaved}/∞`;

  const projects = `${monthlyProjects}/${limits.maxProjectsPerMonth}`;

  return { ideasToday, savedIdeas, projects };
}
