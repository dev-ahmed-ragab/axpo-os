"use client";

import * as React from "react";

import { Download, Sparkles, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { NewReservationDrawer } from "./new-reservation-drawer";

export function RestaurantHeader() {
  const [shift, setShift] = React.useState("dinner");

  const handleExport = () => {
    toast.success("Exporting Restaurant Shift & Dining Operations Report (PDF)");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Restaurant & Dining Operations</h1>
          <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Dinner Service Active • 78% Seated
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          Interactive dining room floor plan, live kitchen display system (KDS), table turn tracking, and reservations
          ledger.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Select value={shift} onValueChange={setShift}>
          <SelectTrigger size="sm" className="w-36">
            <SelectValue placeholder="Shift" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dinner">Dinner Shift</SelectItem>
            <SelectItem value="lunch">Lunch Shift</SelectItem>
            <SelectItem value="late-night">Late Night Lounge</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" />
          Export Report
        </Button>

        <NewReservationDrawer />
      </div>
    </div>
  );
}
