export type ImportStep = "provider" | "consent" | "connecting" | "failed";

export const providers = [
  { id: "cams", name: "CAMS", region: "India", settlement: "MF Central compatible" },
  { id: "karvy", name: "KFintech", region: "India", settlement: "RTA portfolio sync" },
  { id: "nsdl", name: "NSDL CAS", region: "India", settlement: "Consolidated statement" },
];

export function getPortfolioImportAvailability() {
  if (!process.env.NEXT_PUBLIC_PORTFOLIO_AGGREGATOR_CLIENT_ID) {
    return {
      available: false,
      reason:
        "Portfolio import requires production onboarding, API credentials, and account configuration for the external aggregation service.",
    } as const;
  }

  return { available: true, reason: null } as const;
}

export async function startPortfolioImport(providerId: string) {
  await new Promise((resolve) => setTimeout(resolve, 1300));
  const provider = providers.find((item) => item.id === providerId);
  if (!provider || !getPortfolioImportAvailability().available) {
    throw new Error("portfolio_provider_unavailable");
  }
  return { sessionId: crypto.randomUUID(), provider };
}
