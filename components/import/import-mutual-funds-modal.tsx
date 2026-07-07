"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, BadgeCheck, Building2, LockKeyhole, ShieldCheck } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { getPortfolioImportAvailability, providers, startPortfolioImport } from "@/lib/portfolio-provider";

export function ImportMutualFundsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState(providers[0].id);
  const availability = getPortfolioImportAvailability();
  const [step, setStep] = useState<"provider" | "consent" | "connecting" | "failed">("provider");

  const close = () => {
    onClose();
    setTimeout(() => setStep("provider"), 300);
  };

  return (
    <Modal open={open} title="Import Existing Mutual Funds" onClose={close}>
      <AnimatePresence mode="wait">
        {step === "provider" && (
          <motion.div key="provider" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-5">
            {availability.available ? (
              <>
                <p className="text-sm leading-6 text-white/58">
                  Connect your portfolio provider to sync existing mutual fund holdings into DreamFund.
                </p>
                <div className="space-y-3">
                  {providers.map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => setSelected(provider.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                        selected === provider.id ? "border-[#3dd6c4]/50 bg-[#3dd6c4]/12" : "border-white/10 bg-white/7 hover:bg-white/11"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                          <Building2 size={20} />
                        </span>
                        <span>
                          <span className="block font-medium">{provider.name}</span>
                          <span className="text-sm text-white/45">{provider.settlement}</span>
                        </span>
                      </span>
                      {selected === provider.id && <BadgeCheck className="text-[#3dd6c4]" size={20} />}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep("consent")} className="shine flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-black">
                  Continue <ArrowRight size={17} />
                </button>
              </>
            ) : (
              <div className="space-y-5 py-4 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#ff6b8a]/15 text-[#ff6b8a]">
                  <AlertCircle size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Portfolio import is unavailable in this environment.</h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">{availability.reason}</p>
                  <p className="mt-3 text-sm leading-6 text-white/55">
                    This needs human follow-up to complete onboarding with the external service before the feature can be enabled.
                  </p>
                </div>
                <button onClick={close} className="w-full rounded-2xl bg-white px-5 py-3 font-semibold text-black">
                  Return to Dashboard
                </button>
              </div>
            )}
          </motion.div>
        )}
        {step === "consent" && (
          <motion.div key="consent" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-5">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-5">
              <LockKeyhole className="mb-4 text-[#3dd6c4]" />
              <h3 className="font-semibold">Secure portfolio consent</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">
                DreamFund will request read-only access to folio balances, scheme names, purchase value, and latest NAV.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/7 p-4 text-sm text-white/58">
                <ShieldCheck className="mb-2 text-white" size={18} />
                Bank-grade encryption
              </div>
              <div className="rounded-2xl bg-white/7 p-4 text-sm text-white/58">
                <BadgeCheck className="mb-2 text-white" size={18} />
                Read-only sync
              </div>
            </div>
            <button
              onClick={async () => {
                setStep("connecting");
                try {
                  await startPortfolioImport(selected);
                } catch {
                  setStep("failed");
                }
              }}
              className="shine flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-black"
            >
              Authorize Import <ArrowRight size={17} />
            </button>
          </motion.div>
        )}
        {step === "connecting" && (
          <motion.div key="connecting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-10 text-center">
            <div className="mx-auto mb-6 h-16 w-16 animate-spin rounded-full border-2 border-white/10 border-t-[#3dd6c4]" />
            <h3 className="text-lg font-semibold">Connecting securely</h3>
            <p className="mt-2 text-sm text-white/50">Establishing encrypted session with your selected provider.</p>
          </motion.div>
        )}
        {step === "failed" && (
          <motion.div key="failed" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-5 py-4 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#ff6b8a]/15 text-[#ff6b8a]">
              <AlertCircle size={28} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">We could not connect to your portfolio provider.</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">
                Your DreamFund goals are safe. Please try again later or contact the team responsible for the external portfolio aggregation service if onboarding and credentials should already exist.
              </p>
            </div>
            <button onClick={close} className="w-full rounded-2xl bg-white px-5 py-3 font-semibold text-black">
              Return to Dashboard
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
