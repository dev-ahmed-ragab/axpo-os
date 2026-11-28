import type { Metadata } from "next";

import { HealthcareAppointmentsTable } from "./_components/healthcare-appointments-table/healthcare-appointments-table";
import { HealthcareHeader } from "./_components/healthcare-header";
import { HealthcareKpis } from "./_components/healthcare-kpis";
import { HealthcareTriageQueue } from "./_components/healthcare-triage-queue";
import { HealthcareWardGrid } from "./_components/healthcare-ward-grid";

export const metadata: Metadata = {
  title: "Healthcare & Clinical Operations with shadcn/ui",
  description:
    "Explore an enterprise clinical cockpit featuring hospital ward & bed capacity grids, ER triage queues, physician duty rosters, and patient appointments ledger.",
  alternates: {
    canonical: "/dashboard/healthcare",
  },
};

export default function HealthcareDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <HealthcareHeader />
      <HealthcareKpis />

      {/* Main Operations Grid: Ward & Bed Grid & ER Triage Queue */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-8">
          <HealthcareWardGrid />
        </div>
        <div className="xl:col-span-4">
          <HealthcareTriageQueue />
        </div>
      </div>

      {/* Full-width Clinical Appointments & Admissions Ledger */}
      <HealthcareAppointmentsTable />
    </div>
  );
}
