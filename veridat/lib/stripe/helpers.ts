export const PLAN_IDS = {
  starter: "starter",
  growth: "growth",
  agency: "agency",
} as const;

export type PlanId = keyof typeof PLAN_IDS;

export function isPaidPlan(plan?: string | null): plan is PlanId {
  if (!plan) {
    return false;
  }

  return Object.values(PLAN_IDS).includes(plan as PlanId);
}
