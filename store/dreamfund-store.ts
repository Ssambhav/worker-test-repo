"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Activity, DreamGoal, UserSettings } from "@/types/goal";

type DreamFundState = {
  goals: DreamGoal[];
  activities: Activity[];
  settings: UserSettings;
  hydrated: boolean;
  setHydrated: () => void;
  addGoal: (goal: Omit<DreamGoal, "id" | "createdAt" | "paidSips">) => void;
  updateGoal: (goalId: string, updates: Omit<DreamGoal, "id" | "createdAt" | "paidSips">) => void;
  markSipPaid: (goalId: string) => void;
  deleteGoal: (goalId: string) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
};

const starterGoals: DreamGoal[] = [
  {
    id: "home-studio",
    name: "Creative Studio",
    icon: "Sparkles",
    color: "#3dd6c4",
    targetAmount: 1800000,
    currentSavings: 640000,
    expectedAnnualReturn: 12,
    targetYear: 2029,
    monthlySip: 26000,
    createdAt: new Date().toISOString(),
    paidSips: [],
  },
  {
    id: "japan-escape",
    name: "Tokyo Spring",
    icon: "Plane",
    color: "#ffbe5e",
    targetAmount: 420000,
    currentSavings: 145000,
    expectedAnnualReturn: 9,
    targetYear: 2027,
    monthlySip: 18000,
    createdAt: new Date().toISOString(),
    paidSips: [],
  },
  {
    id: "future-home",
    name: "First Home",
    icon: "Home",
    color: "#8f7bff",
    targetAmount: 6000000,
    currentSavings: 1100000,
    expectedAnnualReturn: 11,
    targetYear: 2032,
    monthlySip: 52000,
    createdAt: new Date().toISOString(),
    paidSips: [],
  },
];

export const useDreamFundStore = create<DreamFundState>()(
  persist(
    (set) => ({
      goals: starterGoals,
      activities: [
        { id: "a1", label: "SIP paid", amount: 26000, date: new Date().toISOString(), goalId: "home-studio" },
        { id: "a2", label: "Savings added", amount: 18000, date: new Date(Date.now() - 86400000).toISOString(), goalId: "japan-escape" },
      ],
      settings: {
        currency: "INR",
        notifications: true,
        theme: "dark",
        profileName: "Sambhav",
      },
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      addGoal: (goal) =>
        set((state) => ({
          goals: [
            {
              ...goal,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
              paidSips: [],
            },
            ...state.goals,
          ],
        })),
      updateGoal: (goalId, updates) =>
        set((state) => ({
          goals: state.goals.map((goal) => (goal.id === goalId ? { ...goal, ...updates } : goal)),
        })),
      markSipPaid: (goalId) =>
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === goalId
              ? { ...goal, currentSavings: goal.currentSavings + goal.monthlySip, paidSips: [new Date().toISOString(), ...goal.paidSips] }
              : goal,
          ),
          activities: [
            {
              id: crypto.randomUUID(),
              label: "SIP paid",
              amount: state.goals.find((goal) => goal.id === goalId)?.monthlySip ?? 0,
              date: new Date().toISOString(),
              goalId,
            },
            ...state.activities,
          ],
        })),
      deleteGoal: (goalId) =>
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== goalId),
          activities: state.activities.filter((activity) => activity.goalId !== goalId),
        })),
      updateSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),
    }),
    {
      name: "dreamfund-store",
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
