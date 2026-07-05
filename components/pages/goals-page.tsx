"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useDreamFundStore } from "@/store/dreamfund-store";
import { Modal } from "@/components/ui/modal";
import { GoalForm } from "@/components/goals/goal-form";
import { GoalCard } from "@/components/goals/goal-card";
import { MotionCard } from "@/components/ui/motion-card";

export function GoalsPage() {
  const [open, setOpen] = useState(false);
  const { goals, settings, addGoal } = useDreamFundStore();

  return (
    <div className="px-4 pb-16 pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#3dd6c4]">Goals</p>
            <h1 className="text-4xl font-semibold sm:text-6xl">Build the future in public view.</h1>
          </div>
          <button onClick={() => setOpen(true)} className="shine rounded-full bg-white px-5 py-3 font-semibold text-black">
            <span className="flex items-center gap-2">
              <Plus size={18} /> Create Goal
            </span>
          </button>
        </div>
        {goals.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {goals.map((goal, index) => (
              <GoalCard key={goal.id} goal={goal} currency={settings.currency} delay={index * 0.04} />
            ))}
          </div>
        ) : (
          <MotionCard className="p-8">
            <h2 className="text-2xl font-semibold">No dreams funded yet</h2>
            <p className="mt-2 text-white/50">Start with one goal, one timeline, and one monthly SIP.</p>
          </MotionCard>
        )}
      </div>
      <Modal open={open} title="Create Goal" onClose={() => setOpen(false)}>
        <GoalForm
          submitLabel="Create Goal"
          onSubmit={(goal) => {
            addGoal(goal);
            setOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
