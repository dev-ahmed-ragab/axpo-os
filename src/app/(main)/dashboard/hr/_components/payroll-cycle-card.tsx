import { Banknote, CalendarCheck, CheckCircle2, ChevronRight, FileSpreadsheet, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function PayrollCycleCard() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
            <Banknote className="size-4" />
          </div>
          <div>
            <CardTitle className="leading-none text-base">Payroll & Comp Cycle</CardTitle>
            <CardDescription className="mt-1 text-xs">Cycle: Nov 01 – Nov 30, 2026 • Cutoff in 4 days</CardDescription>
          </div>
        </div>

        <CardAction>
          <Badge
            variant="outline"
            className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 text-xs dark:text-emerald-400"
          >
            <CheckCircle2 className="mr-1 size-3" />
            84% Audited
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Compliance & Timesheet Approval</span>
            <span className="font-medium text-foreground">1,078 / 1,284 Verified</span>
          </div>
          <Progress value={84} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/40 p-3">
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xs">Gross Allocation</span>
            <span className="font-semibold text-foreground text-base">$2,142,500</span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xs">Net Disbursal</span>
            <span className="font-semibold text-foreground text-base">$1,682,000</span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xs">Tax & Withholdings</span>
            <span className="font-medium text-foreground text-sm">$324,500</span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xs">Benefits & Match</span>
            <span className="font-medium text-foreground text-sm">$136,000</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <CalendarCheck className="size-3.5 text-primary" />
            <span>Disbursal Date: Nov 28, 2026</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-emerald-500" />
            <span>SOC-2 Certified</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Button variant="outline" size="sm" className="w-full">
            <FileSpreadsheet data-icon="inline-start" />
            Tax Ledger
          </Button>
          <Button size="sm" className="w-full">
            Review Payrun
            <ChevronRight data-icon="inline-end" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
