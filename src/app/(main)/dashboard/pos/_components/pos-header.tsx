import { RefreshCw, ScanBarcode, User } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { PosShiftReconciliationModal } from "./pos-shift-reconciliation-modal";

export function PosHeader() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Point of Sale & Register</h1>
          <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Terminal #01 • Online
          </Badge>
          <Badge variant="outline" className="hidden gap-1.5 px-2 py-0.5 text-xs text-muted-foreground sm:inline-flex">
            <User className="size-3 text-muted-foreground" />
            Shift #104 (Alex H.)
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          High-velocity in-store checkout, live drawer telemetry, and ticket journal.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="text-muted-foreground hidden items-center gap-1.5 text-xs sm:flex">
          <RefreshCw className="size-3.5" />
          <span>Real-time Sync</span>
        </div>

        <PosShiftReconciliationModal />
      </div>
    </div>
  );
}
