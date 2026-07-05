export type GoalStatus = "on-track" | "attention" | "completed";

export type DreamGoal = {
  id: string;
  name: string;
  icon: string;
  color: string;
  targetAmount: number;
  currentSavings: number;
  expectedAnnualReturn: number;
  targetYear: number;
  monthlySip: number;
  createdAt: string;
  paidSips: string[];
};

export type UserSettings = {
  currency: "INR" | "USD" | "EUR" | "GBP";
  notifications: boolean;
  theme: "dark" | "light";
  profileName: string;
};

export type Activity = {
  id: string;
  label: string;
  amount: number;
  date: string;
  goalId: string;
};
