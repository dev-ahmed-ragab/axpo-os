import type { Metadata } from "next";

import { DepartmentDistribution } from "./_components/department-distribution";
import { EmployeesTable } from "./_components/employees-table/employees-table";
import { HeadcountGrowthChart } from "./_components/headcount-growth-chart";
import { HrHeader } from "./_components/hr-header";
import { HrKpis } from "./_components/hr-kpis";
import { LeaveRequestsCard } from "./_components/leave-requests-card";
import { PayrollCycleCard } from "./_components/payroll-cycle-card";
import { RecruitmentPipeline } from "./_components/recruitment-pipeline";

export const metadata: Metadata = {
  title: "Enterprise HR & People Operations Dashboard with shadcn/ui",
  description:
    "Explore an enterprise HR cockpit with workforce analytics, headcount growth velocity, payroll cycles, leave triage, and employee directory.",
  alternates: {
    canonical: "/dashboard/hr",
  },
};

export default function HrDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <HrHeader />
      <HrKpis />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-7">
          <HeadcountGrowthChart />
        </div>
        <div className="xl:col-span-5">
          <DepartmentDistribution />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-4">
          <PayrollCycleCard />
        </div>
        <div className="xl:col-span-4">
          <LeaveRequestsCard />
        </div>
        <div className="xl:col-span-4">
          <RecruitmentPipeline />
        </div>
      </div>

      <EmployeesTable />
    </div>
  );
}
