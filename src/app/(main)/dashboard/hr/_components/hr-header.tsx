import { Download, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { AddEmployeeDrawer } from "./add-employee-drawer";

export function HrHeader() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Workforce & People Ops</h1>
        <p className="text-muted-foreground text-sm">
          Global headcount telemetry, compensation health, leave requests, and talent acquisition.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="text-muted-foreground hidden items-center gap-1.5 text-xs sm:flex">
          <RefreshCw className="size-3.5" />
          <span>Live Sync</span>
        </div>

        <Button variant="outline" size="sm">
          <Download data-icon="inline-start" />
          Export
        </Button>

        <AddEmployeeDrawer />
      </div>
    </div>
  );
}
