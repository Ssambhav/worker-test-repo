"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarClock, DownloadCloud, Plus, Sparkles, Target, WalletCards } from "lucide-react";
import { useDreamFundStore } from "@/store/dreamfund-store";
import { formatCurrency, projectedCorpus, projectionSeries } from "@/lib/calculations";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { MotionCard } from "@/components/ui/motion-card";
import { GoalCard } from "@/components/goals/goal-card";
import { PortfolioChart } from "@/components/charts/portfolio-chart";
import { ImportMutualFundsModal } from "@/components/import/import-mutual-funds-modal";

export function DashboardPage() {
  const { goals, activities, settings } = useDreamFundStore();
  const [importOpen, setImportOpen] = useState(false);
  const totals = useMemo(() => {
    const target = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
    const invested = goals.reduce((sum, goal) => sum + goal.currentSavings, 0);
    const sip = goals.reduce((sum, goal) => sum + goal.monthlySip, 0);
    const projected = goals.reduce((sum, goal) => sum + projectedCorpus(goal), 0);
    return {
      target,
      invested,
      sip,
      projected,
      progress: target === 0 ? 0 : (invested / target) * 100,
    };
  }, [goals]);

  const chartData = useMemo(() => {
    if (!goals.length) return [];
    const maxYear = Math.max(...goals.map((goal) => goal.targetYear));
    const now = new Date().getFullYear();
    return Array.from({ length: Math.max(1, maxYear - now + 1) }, (_, index) => {
      const year = now + index;
      return {
        year,
        projected: goals.reduce((sum, goal) => {
          const point = projectionSeries(goal).find((item) => item.year === year);
          return sum + (point?.projected ?? projectedCorpus(goal));
        }, 0),
      };
    });
  }, [goals]);

  return (
    <div className="px-4 pb-16 pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#3dd6c4]">Dashboard</p>
            <h1 className="text-4xl font-semibold sm:text-6xl">Your dreams, quantified.</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setImportOpen(true)} className="shine rounded-full bg-[#3dd6c4] px-5 py-3 font-semibold text-black shadow-2xl shadow-[#3dd6c4]/20">
              <span className="flex items-center gap-2">
                <DownloadCloud size={18} /> Import Existing Mutual Funds
              </span>
            </button>
            <Link href="/goals" className="rounded-full border border-white/12 bg-white/8 px-5 py-3 font-semibold text-white transition hover:bg-white/13">
              <span className="flex items-center gap-2">
                <Plus size={18} /> Goal
              </span>
            </Link>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Goals", value: goals.length, icon: Target, plain: true },
            { label: "Target Amount", value: totals.target, icon: Sparkles },
            { label: "Total Invested", value: totals.invested, icon: WalletCards },
            { label: "Monthly SIP", value: totals.sip, icon: CalendarClock },
          ].map((item, index) => (
            <MotionCard key={item.label} delay={index * 0.06} className="p-5">
              <item.icon className="mb-7 text-white/55" size={22} />
              <p className="text-sm text-white/45">{item.label}</p>
              <p className="mt-2 text-3xl font-semibold">
                <AnimatedNumber value={item.value} formatter={item.plain ? (value) => Math.round(value).toString() : (value) => formatCurrency(value, settings.currency)} />
              </p>
            </MotionCard>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <MotionCard className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Projected Growth</h2>
                <p className="text-sm text-white/45">Across all active goals</p>
              </div>
              <span className="rounded-full bg-white/8 px-4 py-2 text-sm text-white/60">{formatCurrency(totals.projected, settings.currency)}</span>
            </div>
            <PortfolioChart data={chartData} currency={settings.currency} />
          </MotionCard>
          <MotionCard className="p-6">
            <h2 className="text-xl font-semibold">Overall Progress</h2>
            <div className="mt-8">
              <div className="mb-3 flex justify-between text-sm text-white/55">
                <span>{formatCurrency(totals.invested, settings.currency)}</span>
                <span>{Math.round(totals.progress)}%</span>
              </div>
              <div className="h-4 rounded-full bg-white/9">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.max(0, totals.progress))}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#3dd6c4] to-[#ffbe5e]"
                />
              </div>
            </div>
            <div className="mt-8 rounded-[1.5rem] bg-white/7 p-4">
              <p className="text-sm text-white/45">Upcoming SIP</p>
              <p className="mt-1 text-2xl font-semibold">{formatCurrency(totals.sip, settings.currency)}</p>
            </div>
          </MotionCard>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.55fr]">
          <div className="grid gap-4 md:grid-cols-2">
            {goals.length ? (
              goals.slice(0, 4).map((goal, index) => <GoalCard key={goal.id} goal={goal} currency={settings.currency} delay={index * 0.05} />)
            ) : (
              <MotionCard className="p-8 md:col-span-2">
                <h3 className="text-2xl font-semibold">No goals yet</h3>
                <p className="mt-2 text-white/50">Create your first DreamFund goal and start building a plan.</p>
                <Link href="/goals" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black">
                  Create Goal <ArrowRight size={17} />
                </Link>
              </MotionCard>
            )}
          </div>
          <MotionCard className="p-6">
            <h2 className="text-xl font-semibold">Recent activity</h2>
            <div className="mt-5 space-y-3">
              {activities.slice(0, 6).map((activity) => {
                const goal = goals.find((item) => item.id === activity.goalId);
                return (
                  <div key={activity.id} className="flex items-center justify-between rounded-2xl bg-white/7 p-4">
                    <div>
                      <p className="font-medium">{activity.label}</p>
                      <p className="text-sm text-white/45">{goal?.name ?? "Goal"}</p>
                    </div>
                    <p className="font-semibold">{formatCurrency(activity.amount, settings.currency)}</p>
                  </div>
                );
              })}
            </div>
          </MotionCard>
        </div>
      </div>
      <ImportMutualFundsModal open={importOpen} onClose={() => setImportOpen(false)} />
    </div>
  );
}
