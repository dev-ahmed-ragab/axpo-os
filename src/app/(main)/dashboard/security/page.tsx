import type { Metadata } from "next";

import { SecurityAuditTable } from "./_components/security-audit-table/security-audit-table";
import { SecurityDefenseGrid } from "./_components/security-defense-grid";
import { SecurityHeader } from "./_components/security-header";
import { SecurityIncidentsQueue } from "./_components/security-incidents-queue";
import { SecurityKpis } from "./_components/security-kpis";

export const metadata: Metadata = {
  title: "Security & Audit Center with shadcn/ui",
  description:
    "Explore an enterprise security operations center featuring WAF defense nodes, compliance posture controls, CVE triage queues, and immutable audit logs.",
  alternates: {
    canonical: "/dashboard/security",
  },
};

export default function SecurityDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <SecurityHeader />
      <SecurityKpis />

      {/* Main Operations Grid: Defense Nodes & Threat/CVE Triage Queue */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-8">
          <SecurityDefenseGrid />
        </div>
        <div className="xl:col-span-4">
          <SecurityIncidentsQueue />
        </div>
      </div>

      {/* Full-width Immutable Security & Audit Ledger */}
      <SecurityAuditTable />
    </div>
  );
}
