"use client";

import * as React from "react";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { NewAppointmentDrawer } from "./new-appointment-drawer";

export function HealthcareHeader() {
  const [shift, setShift] = React.useState("all-day");

  const handleExport = () => {
    toast.success("Exporting Clinical Operations & Bed Capacity Report (PDF)");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Healthcare &amp; Clinical Operations</h1>
          <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Clinical Ops Active • 84% Bed Capacity
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          Real-time hospital ward capacity, ER triage queue, physician duty roster, and patient appointments ledger.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Select value={shift} onValueChange={setShift}>
          <SelectTrigger size="sm" className="w-44" aria-label="Select clinical shift">
            <SelectValue placeholder="Shift" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-day">Day Shift (All Wards)</SelectItem>
            <SelectItem value="er-rotation">ER Rotation</SelectItem>
            <SelectItem value="night-call">Night On-Call</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" />
          Export Clinical Report
        </Button>

        <NewAppointmentDrawer />
      </div>
    </div>
  );
}
