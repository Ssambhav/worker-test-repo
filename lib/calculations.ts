import { DreamGoal, GoalStatus } from "@/types/goal";

const futureValueOfMonthlySip = (monthlySip: number, monthlyRate: number, months: number) => {
  if (months <= 0 || monthlySip <= 0) return 0;

  if (monthlyRate === 0) {
    return monthlySip * months;
  }

  const growthFactor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
  return monthlySip * growthFactor * (1 + monthlyRate);
};

export const formatCurrency = (value: number, currency = "INR") =>
  new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

export const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));

export const monthsRemaining = (targetYear: number) => {
  const now = new Date();
  const target = new Date(targetYear, 11, 31);
  return Math.max(0, (target.getFullYear() - now.getFullYear()) * 12 + target.getMonth() - now.getMonth());
};

export const remainingAmount = (goal: DreamGoal) => Math.max(0, goal.targetAmount - goal.currentSavings);

export const completionPercentage = (goal: DreamGoal) =>
  goal.targetAmount === 0 ? 0 : clamp((goal.currentSavings / goal.targetAmount) * 100);

export const requiredSip = (goal: DreamGoal) => {
  const months = monthsRemaining(goal.targetYear);
  if (months <= 0) return remainingAmount(goal);
  const monthlyRate = goal.expectedAnnualReturn / 100 / 12;
  const balance = remainingAmount(goal);
  if (monthlyRate === 0) return balance / months;
  const factor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
  return balance / (factor * (1 + monthlyRate));
};

export const projectedCorpus = (goal: DreamGoal) => {
  const months = monthsRemaining(goal.targetYear);
  const monthlyRate = goal.expectedAnnualReturn / 100 / 12;
  const savingsGrowth = goal.currentSavings * Math.pow(1 + monthlyRate, months);
  const sipGrowth = futureValueOfMonthlySip(goal.monthlySip, monthlyRate, months);
  return savingsGrowth + sipGrowth;
};

export const goalStatus = (goal: DreamGoal): GoalStatus => {
  if (completionPercentage(goal) >= 100) return "completed";
  return projectedCorpus(goal) >= goal.targetAmount ? "on-track" : "attention";
};

export const projectionSeries = (goal: DreamGoal) => {
  const years = Math.max(1, goal.targetYear - new Date().getFullYear() + 1);
  const monthlyRate = goal.expectedAnnualReturn / 100 / 12;
  return Array.from({ length: years }, (_, index) => {
    const monthCount = index * 12;
    const savingsGrowth = goal.currentSavings * Math.pow(1 + monthlyRate, monthCount);
    const sipGrowth = futureValueOfMonthlySip(goal.monthlySip, monthlyRate, monthCount);
    return {
      year: new Date().getFullYear() + index,
      projected: Math.round(savingsGrowth + sipGrowth),
      target: goal.targetAmount,
    };
  });
};
