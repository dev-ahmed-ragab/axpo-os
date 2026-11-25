import type { Metadata } from "next";

import { AssetAllocation } from "./_components/asset-allocation";
import { CryptoHeader } from "./_components/crypto-header";
import { CryptoKpis } from "./_components/crypto-kpis";
import { CryptoTransactionsTable } from "./_components/crypto-transactions-table/crypto-transactions-table";
import { NetworkGasCard } from "./_components/network-gas-card";
import { PortfolioGrowthChart } from "./_components/portfolio-growth-chart";
import { StakingPositionsCard } from "./_components/staking-positions-card";

export const metadata: Metadata = {
  title: "Crypto & Digital Assets Cockpit with shadcn/ui",
  description:
    "Explore an institutional digital asset cockpit with real-time portfolio valuation, multi-chain gas telemetry, staking yields, and transaction ledger.",
  alternates: {
    canonical: "/dashboard/crypto",
  },
};

export default function CryptoDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <CryptoHeader />
      <CryptoKpis />

      {/* Primary Analytics Row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-8">
          <PortfolioGrowthChart />
        </div>
        <div className="xl:col-span-4">
          <AssetAllocation />
        </div>
      </div>

      {/* Operations Row: Gas Tracker & Staking */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-6">
          <NetworkGasCard />
        </div>
        <div className="xl:col-span-6">
          <StakingPositionsCard />
        </div>
      </div>

      {/* Full-width Blockchain Transaction Ledger */}
      <CryptoTransactionsTable />
    </div>
  );
}
