"use client";

import * as React from "react";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { NewBookingDrawer } from "./new-booking-drawer";

export function HotelHeader() {
  const [shift, setShift] = React.useState("day");

  const handleExport = () => {
    toast.success("Exporting Hotel Front Desk & Occupancy Report (PDF)");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Hotel & Hospitality Operations</h1>
          <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Front Desk Active • 81% Occupancy
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          Real-time room inventory, floor occupancy grid, housekeeping turnover queue, and guest reservations ledger.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Select value={shift} onValueChange={setShift}>
          <SelectTrigger size="sm" className="w-40" aria-label="Select front desk shift">
            <SelectValue placeholder="Shift" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Day Shift (All Floors)</SelectItem>
            <SelectItem value="evening">Evening Check-In</SelectItem>
            <SelectItem value="night">Night Audit</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" />
          Export Report
        </Button>

        <NewBookingDrawer />
      </div>
    </div>
  );
}
