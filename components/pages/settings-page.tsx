"use client";

import { Bell, Moon, UserRound, Wallet } from "lucide-react";
import { useDreamFundStore } from "@/store/dreamfund-store";
import { MotionCard } from "@/components/ui/motion-card";

export function SettingsPage() {
  const { settings, updateSettings } = useDreamFundStore();

  return (
    <div className="px-4 pb-16 pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#3dd6c4]">Settings</p>
          <h1 className="text-4xl font-semibold sm:text-6xl">Make DreamFund yours.</h1>
        </div>
        <div className="space-y-4">
          <MotionCard className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <UserRound size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Profile</h2>
                  <p className="text-sm text-white/45">Personalize your planning space.</p>
                </div>
              </div>
              <input
                value={settings.profileName}
                onChange={(event) => updateSettings({ profileName: event.target.value })}
                className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none focus:border-white/25"
              />
            </div>
          </MotionCard>
          <MotionCard className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Wallet size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Currency</h2>
                  <p className="text-sm text-white/45">Used across goals and projections.</p>
                </div>
              </div>
              <select
                value={settings.currency}
                onChange={(event) => updateSettings({ currency: event.target.value as typeof settings.currency })}
                className="rounded-2xl border border-white/10 bg-[#11151d] px-4 py-3 text-white outline-none focus:border-white/25"
              >
                {["INR", "USD", "EUR", "GBP"].map((currency) => (
                  <option key={currency}>{currency}</option>
                ))}
              </select>
            </div>
          </MotionCard>
          <MotionCard className="p-6">
            <div className="flex items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Bell size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Notifications</h2>
                  <p className="text-sm text-white/45">Monthly SIP reminders.</p>
                </div>
              </div>
              <button
                onClick={() => updateSettings({ notifications: !settings.notifications })}
                className={`h-8 w-14 rounded-full p-1 transition ${settings.notifications ? "bg-[#3dd6c4]" : "bg-white/15"}`}
              >
                <span className={`block h-6 w-6 rounded-full bg-white transition ${settings.notifications ? "translate-x-6" : ""}`} />
              </button>
            </div>
          </MotionCard>
          <MotionCard className="p-6">
            <div className="flex items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Moon size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Theme</h2>
                  <p className="text-sm text-white/45">Switch the visual mode.</p>
                </div>
              </div>
              <button
                onClick={() => updateSettings({ theme: settings.theme === "dark" ? "light" : "dark" })}
                className={`h-8 w-14 rounded-full p-1 transition ${settings.theme === "light" ? "bg-[#ffbe5e]" : "bg-white/15"}`}
              >
                <span className={`block h-6 w-6 rounded-full bg-white transition ${settings.theme === "light" ? "translate-x-6" : ""}`} />
              </button>
            </div>
          </MotionCard>
        </div>
      </div>
    </div>
  );
}
