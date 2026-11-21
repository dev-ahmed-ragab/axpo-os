import type { Metadata } from "next";

import { PosHeader } from "./_components/pos-header";
import { PosKpis } from "./_components/pos-kpis";
import { PosOrdersTable } from "./_components/pos-orders-table/pos-orders-table";
import { PosTerminal } from "./_components/pos-terminal";

export const metadata: Metadata = {
  title: "Point of Sale (POS) & Register Dashboard with shadcn/ui",
  description:
    "Explore an enterprise POS terminal with fast-tap catalog, live register cart, drawer reconciliation, and ticket journal.",
  alternates: {
    canonical: "/dashboard/pos",
  },
};

export default function PosDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <PosHeader />
      <PosKpis />
      <PosTerminal />
      <PosOrdersTable />
    </div>
  );
}
