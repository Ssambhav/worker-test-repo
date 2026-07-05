"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DreamGoal } from "@/types/goal";
import { completionPercentage, formatCurrency, goalStatus, remainingAmount } from "@/lib/calculations";
import { MotionCard } from "@/components/ui/motion-card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { GoalIcon } from "@/components/goals/goal-icon";

export function GoalCard({ goal, currency, delay = 0 }: { goal: DreamGoal; currency: string; delay?: number }) {
  const status = goalStatus(goal);
  return (
    <MotionCard delay={delay} className="group p-5">
      <Link href={`/goals/${goal.id}`} className="block">
        <div className="mb-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl" style={{ backgroundColor: `${goal.color}24` }}>
              <GoalIcon name={goal.icon} color={goal.color} size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-white">{goal.name}</h3>
              <p className="text-sm capitalize text-white/45">{status.replace("-", " ")}</p>
            </div>
          </div>
          <span className="rounded-full bg-white/8 p-2 text-white/55 transition group-hover:bg-white group-hover:text-black">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <ProgressRing value={completionPercentage(goal)} color={goal.color} size={112} />
          <div className="min-w-0 flex-1 text-right">
            <div className="text-sm text-white/45">Invested</div>
            <div className="text-2xl font-semibold">{formatCurrency(goal.currentSavings, currency)}</div>
            <div className="mt-3 text-sm text-white/45">Remaining</div>
            <div className="font-medium">{formatCurrency(remainingAmount(goal), currency)}</div>
          </div>
        </div>
      </Link>
    </MotionCard>
  );
}
