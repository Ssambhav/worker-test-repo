"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GoalIcon, goalIconNames } from "@/components/goals/goal-icon";
import { DreamGoal } from "@/types/goal";

const colors = ["#3dd6c4", "#ffbe5e", "#8f7bff", "#ff6b8a", "#63a4ff", "#8ee86b"];

type Draft = {
  name: string;
  icon: string;
  color: string;
  targetAmount: string;
  currentSavings: string;
  expectedAnnualReturn: string;
  targetYear: string;
  monthlySip: string;
};

export function GoalForm({
  initialGoal,
  submitLabel,
  onSubmit,
}: {
  initialGoal?: DreamGoal;
  submitLabel: string;
  onSubmit: (goal: Omit<DreamGoal, "id" | "createdAt" | "paidSips">) => void;
}) {
  const [draft, setDraft] = useState<Draft>({
    name: initialGoal?.name ?? "",
    icon: initialGoal?.icon ?? "Sparkles",
    color: initialGoal?.color ?? colors[0],
    targetAmount: String(initialGoal?.targetAmount ?? ""),
    currentSavings: String(initialGoal?.currentSavings ?? ""),
    expectedAnnualReturn: String(initialGoal?.expectedAnnualReturn ?? 12),
    targetYear: String(initialGoal?.targetYear ?? new Date().getFullYear() + 3),
    monthlySip: String(initialGoal?.monthlySip ?? ""),
  });

  const update = (key: keyof Draft, value: string) => setDraft((state) => ({ ...state, [key]: value }));

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({
          name: draft.name || "Untitled Dream",
          icon: draft.icon,
          color: draft.color,
          targetAmount: Number(draft.targetAmount),
          currentSavings: Number(draft.currentSavings || 0),
          expectedAnnualReturn: Number(draft.expectedAnnualReturn || 0),
          targetYear: Number(draft.targetYear || new Date().getFullYear()),
          monthlySip: Number(draft.monthlySip || 0),
        });
      }}
    >
      <label className="block">
        <span className="mb-2 block text-sm text-white/55">Goal name</span>
        <input
          value={draft.name}
          onChange={(event) => update("name", event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none transition focus:border-white/25"
          placeholder="Beach house, world tour, dream car"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ["targetAmount", "Target amount"],
          ["currentSavings", "Current savings"],
          ["monthlySip", "Monthly SIP"],
          ["expectedAnnualReturn", "Expected annual return %"],
          ["targetYear", "Target year"],
        ].map(([key, label]) => (
          <label key={key} className="block">
            <span className="mb-2 block text-sm text-white/55">{label}</span>
            <input
              type="number"
              value={draft[key as keyof Draft]}
              onChange={(event) => update(key as keyof Draft, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none transition focus:border-white/25"
            />
          </label>
        ))}
      </div>
      <div>
        <span className="mb-3 block text-sm text-white/55">Icon</span>
        <div className="flex flex-wrap gap-2">
          {goalIconNames.map((name) => (
            <button
              type="button"
              key={name}
              onClick={() => update("icon", name)}
              className={`grid h-11 w-11 place-items-center rounded-2xl border transition ${
                draft.icon === name ? "border-white/30 bg-white text-black" : "border-white/10 bg-white/8 text-white/70 hover:bg-white/14"
              }`}
            >
              <GoalIcon name={name} size={18} />
            </button>
          ))}
        </div>
      </div>
      <div>
        <span className="mb-3 block text-sm text-white/55">Color</span>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => update("color", color)}
              className="grid h-9 w-9 place-items-center rounded-full transition hover:scale-110"
              style={{ backgroundColor: color }}
            >
              {draft.color === color && <span className="h-3 w-3 rounded-full bg-black/70" />}
            </button>
          ))}
        </div>
      </div>
      <motion.button
        whileTap={{ scale: 0.98 }}
        className="shine w-full rounded-2xl bg-white px-5 py-3 font-semibold text-black shadow-2xl shadow-white/10"
      >
        {submitLabel}
      </motion.button>
    </form>
  );
}
