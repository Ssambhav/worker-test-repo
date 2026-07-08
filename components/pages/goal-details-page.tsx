"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Check, Pencil, Trash2 } from "lucide-react";
import { useDreamFundStore } from "@/store/dreamfund-store";
import { completionPercentage, formatCurrency, monthsRemaining, projectedCorpus, projectionSeries, remainingAmount, requiredSip } from "@/lib/calculations";
import { GoalIcon } from "@/components/goals/goal-icon";
import { ProgressRing } from "@/components/ui/progress-ring";
import { MotionCard } from "@/components/ui/motion-card";
import { PortfolioChart } from "@/components/charts/portfolio-chart";
import { Modal } from "@/components/ui/modal";
import { GoalForm } from "@/components/goals/goal-form";

export function GoalDetailsPage({ id }: { id: string }) {
  const router = useRouter();
  const { goals, settings, markSipPaid, deleteGoal, updateGoal } = useDreamFundStore();
  const [editOpen, setEditOpen] = useState(false);
  const goal = goals.find((item) => item.id === id);
  const timeline = useMemo(() => (goal ? projectionSeries(goal) : []), [goal]);

  if (!goal) {
    return (
      <div className="px-4 pb-16 pt-28">
        <div className="glass mx-auto max-w-2xl rounded-[2rem] p-8">
          <h1 className="text-2xl font-semibold">Goal not found</h1>
          <Link href="/goals" className="mt-6 inline-flex rounded-full bg-white px-5 py-3 font-semibold text-black">
            Back to Goals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pb-16 pt-28">
      <div className="mx-auto max-w-7xl">
        <Link href="/goals" className="mb-6 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white">
          <ArrowLeft size={17} /> Goals
        </Link>
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-[1.5rem]" style={{ backgroundColor: `${goal.color}24` }}>
              <GoalIcon name={goal.icon} color={goal.color} size={28} />
            </div>
            <div>
              <p className="mb-2 text-sm uppercase tracking-[0.24em] text-[#3dd6c4]">Goal Details</p>
              <h1 className="text-4xl font-semibold sm:text-6xl">{goal.name}</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setEditOpen(true)} className="rounded-full border border-white/12 bg-white/8 px-5 py-3 font-semibold text-white transition hover:bg-white/13">
              <span className="flex items-center gap-2">
                <Pencil size={17} /> Edit
              </span>
            </button>
            <button
              onClick={() => {
                deleteGoal(goal.id);
                router.push("/goals");
              }}
              className="rounded-full border border-[#ff6b8a]/25 bg-[#ff6b8a]/12 px-5 py-3 font-semibold text-[#ff9aac] transition hover:bg-[#ff6b8a]/18"
            >
              <span className="flex items-center gap-2">
                <Trash2 size={17} /> Delete
              </span>
            </button>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-[0.7fr_1.3fr]">
          <MotionCard className="p-6">
            <div className="flex justify-center">
              <ProgressRing value={completionPercentage(goal)} color={goal.color} size={180} />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                ["Target", formatCurrency(goal.targetAmount, settings.currency)],
                ["Invested", formatCurrency(goal.currentSavings, settings.currency)],
                ["Remaining", formatCurrency(remainingAmount(goal), settings.currency)],
                ["Months left", String(monthsRemaining(goal.targetYear))],
                ["Monthly SIP", formatCurrency(goal.monthlySip, settings.currency)],
                ["Required SIP", formatCurrency(requiredSip(goal), settings.currency)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/7 p-4">
                  <p className="text-sm text-white/45">{label}</p>
                  <p className="mt-1 font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </MotionCard>
          <MotionCard className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Projected Growth</h2>
                <p className="text-sm text-white/45">Expected corpus by {goal.targetYear}: {formatCurrency(projectedCorpus(goal), settings.currency)}</p>
              </div>
            </div>
            <PortfolioChart data={timeline} currency={settings.currency} />
          </MotionCard>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <MotionCard className="p-6">
            <h2 className="text-xl font-semibold">Upcoming SIPs</h2>
            <div className="mt-5 space-y-3">
              {Array.from({ length: 4 }, (_, index) => {
                const date = new Date();
                date.setMonth(date.getMonth() + index);
                return (
                  <div key={date.toISOString()} className="flex items-center justify-between rounded-2xl bg-white/7 p-4">
                    <span className="flex items-center gap-3">
                      <Calendar size={18} className="text-white/45" />
                      <span>{date.toLocaleString("en-IN", { month: "long", year: "numeric" })}</span>
                    </span>
                    <span className="font-semibold">{formatCurrency(goal.monthlySip, settings.currency)}</span>
                  </div>
                );
              })}
            </div>
            <button onClick={() => markSipPaid(goal.id)} className="shine mt-5 w-full rounded-2xl bg-white px-5 py-3 font-semibold text-black">
              <span className="flex items-center justify-center gap-2">
                <Check size={18} /> Mark SIP as Paid
              </span>
            </button>
          </MotionCard>
          <MotionCard className="p-6">
            <h2 className="text-xl font-semibold">Investment timeline</h2>
            <div className="mt-5 space-y-3">
              {[...goal.paidSips].slice(0, 6).map((sip) => (
                <div key={sip} className="flex items-center justify-between rounded-2xl bg-white/7 p-4">
                  <span>{new Date(sip).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  <span className="font-semibold text-[#3dd6c4]">{formatCurrency(goal.monthlySip, settings.currency)}</span>
                </div>
              ))}
              {!goal.paidSips.length && <div className="rounded-2xl bg-white/7 p-6 text-white/50">Your first paid SIP will appear here.</div>}
            </div>
          </MotionCard>
        </div>
      </div>
      <Modal open={editOpen} title="Edit Goal" onClose={() => setEditOpen(false)}>
        <GoalForm
          initialGoal={goal}
          submitLabel="Save Changes"
          onSubmit={(updates) => {
            updateGoal(goal.id, updates);
            setEditOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
