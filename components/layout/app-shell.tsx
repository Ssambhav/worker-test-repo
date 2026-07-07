"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CircleDollarSign, Home, Settings, Sparkles, Target } from "lucide-react";
import { useDreamFundStore } from "@/store/dreamfund-store";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/goals", label: "Goals", icon: Target },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const x = useSpring(useMotionValue(0), { stiffness: 70, damping: 24 });
  const y = useSpring(useMotionValue(0), { stiffness: 70, damping: 24 });
  const { settings } = useDreamFundStore();

  useEffect(() => {
    const theme = settings.theme ?? "dark";
    const root = document.documentElement;

    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.body.style.colorScheme = theme;
  }, [settings.theme]);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const mx = (event.clientX / window.innerWidth) * 100;
      const my = (event.clientY / window.innerHeight) * 100;
      document.body.style.setProperty("--mx", `${mx}%`);
      document.body.style.setProperty("--my", `${my}%`);
      x.set((event.clientX - window.innerWidth / 2) / 28);
      y.set((event.clientY - window.innerHeight / 2) / 28);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <div className="min-h-screen">
      <div className="premium-grid pointer-events-none fixed inset-0 z-0 opacity-70" />
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed right-[6%] top-24 z-0 h-64 w-64 rounded-full bg-[#3dd6c4]/15 blur-3xl"
      />
      <motion.div
        style={{ x: y, y: x }}
        className="pointer-events-none fixed bottom-16 left-[8%] z-0 h-72 w-72 rounded-full bg-[#ffbe5e]/10 blur-3xl"
      />
      <FloatingNav pathname={pathname} />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

function FloatingNav({ pathname }: { pathname: string }) {
  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-3 py-3">
        <Link href="/" className="flex items-center gap-2 pl-2 text-sm font-semibold tracking-wide text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">
            <CircleDollarSign size={19} />
          </span>
          <span className="hidden sm:block">DreamFund</span>
        </Link>
        <div className="flex items-center gap-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className="relative rounded-full px-3 py-2 text-sm text-white/70 transition hover:text-white">
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/12 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon size={16} />
                  <span className="hidden md:inline">{item.label}</span>
                </span>
              </Link>
            );
          })}
        </div>
        <Link href="/goals" className="shine rounded-full bg-white px-4 py-2 text-sm font-semibold text-black shadow-2xl transition hover:scale-[1.02]">
          <span className="flex items-center gap-2">
            <Sparkles size={16} />
            <span className="hidden sm:inline">New Goal</span>
          </span>
        </Link>
      </nav>
    </header>
  );
}
