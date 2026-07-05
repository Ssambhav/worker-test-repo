"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BarChart3, CheckCircle2, Layers3, ShieldCheck, Sparkles, Target } from "lucide-react";
import { MotionCard } from "@/components/ui/motion-card";

const features = [
  { icon: Target, title: "Dream-led goals", copy: "Name the life you want and map it into a clear target amount, timeline, and SIP plan." },
  { icon: BarChart3, title: "Live projections", copy: "Visualize the path from today’s savings to tomorrow’s corpus with return-aware growth curves." },
  { icon: ShieldCheck, title: "Private by design", copy: "Your plan stays in your browser with local-first storage and no backend dependency." },
];

export function LandingPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div className="px-4 pb-16 pt-28">
      <section className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 py-10 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/7 px-4 py-2 text-sm text-white/70"
          >
            <Sparkles size={16} className="text-[#3dd6c4]" />
            Turn your dreams into financial goals.
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-balance max-w-4xl text-6xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-8xl"
          >
            Invest with purpose.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-white/58"
          >
            DreamFund gives every rupee a destination. Build goals, calculate SIPs, watch progress compound, and keep your future visible.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-9 flex flex-wrap gap-3">
            <Link href="/dashboard" className="shine rounded-full bg-white px-6 py-4 font-semibold text-black shadow-2xl shadow-white/10">
              <span className="flex items-center gap-2">
                Open Dashboard <ArrowRight size={18} />
              </span>
            </Link>
            <Link href="/goals" className="rounded-full border border-white/12 bg-white/8 px-6 py-4 font-semibold text-white transition hover:bg-white/13">
              Create Goal
            </Link>
          </motion.div>
        </div>
        <motion.div style={{ y }} className="relative min-h-[560px]">
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-[#3dd6c4]/20 via-white/6 to-[#ffbe5e]/18 blur-3xl" />
          <motion.div
            initial={{ opacity: 0, rotateX: 16, y: 30 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ delay: 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass absolute left-0 top-10 w-full rounded-[2.5rem] p-6"
          >
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-white/45">Projected corpus</p>
                <h2 className="mt-1 text-4xl font-semibold">₹72.4L</h2>
              </div>
              <div className="rounded-full bg-[#3dd6c4]/18 px-4 py-2 text-sm text-[#78ffee]">+18.2%</div>
            </div>
            <div className="flex h-64 items-end gap-3">
              {[42, 56, 48, 72, 64, 86, 100, 92, 118, 140].map((height, index) => (
                <motion.div
                  key={height}
                  initial={{ height: 0 }}
                  animate={{ height }}
                  transition={{ delay: 0.38 + index * 0.04, type: "spring", stiffness: 140, damping: 18 }}
                  className="flex-1 rounded-t-2xl bg-gradient-to-t from-[#3dd6c4]/20 to-[#3dd6c4]"
                />
              ))}
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -bottom-2 right-6 w-64 rounded-[2rem] p-5"
          >
            <Layers3 className="mb-4 text-[#ffbe5e]" />
            <p className="text-sm text-white/45">Monthly SIP</p>
            <p className="mt-1 text-3xl font-semibold">₹52,000</p>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-full w-[68%] rounded-full bg-[#ffbe5e]" />
            </div>
          </motion.div>
        </motion.div>
      </section>
      <section className="mx-auto max-w-7xl py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <MotionCard key={feature.title} delay={index * 0.08} className="p-6">
              <feature.icon className="mb-8 text-[#3dd6c4]" size={28} />
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-white/55">{feature.copy}</p>
            </MotionCard>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 py-16 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#3dd6c4]">How it works</p>
          <h2 className="text-4xl font-semibold">Plan in minutes. Track for years.</h2>
        </div>
        <div className="space-y-4">
          {["Create a goal with target year and savings.", "Let DreamFund calculate required SIP and projected corpus.", "Mark monthly SIPs paid and watch your plan move."].map((item) => (
            <div key={item} className="glass-soft flex items-center gap-4 rounded-3xl p-5">
              <CheckCircle2 className="shrink-0 text-[#3dd6c4]" />
              <p className="text-white/72">{item}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-3">
        {["The first finance app that made my goals feel tangible.", "Beautiful enough to open daily and serious enough to trust.", "SIP planning finally feels like product design for your life."].map((quote) => (
          <div key={quote} className="glass-soft rounded-[2rem] p-6">
            <p className="leading-7 text-white/72">“{quote}”</p>
            <p className="mt-5 text-sm text-white/42">DreamFund user</p>
          </div>
        ))}
      </section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 py-10 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <span>DreamFund</span>
        <span>Turn your dreams into financial goals.</span>
      </footer>
    </div>
  );
}
