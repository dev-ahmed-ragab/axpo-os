"use client";

import * as React from "react";

import { AlertCircle, Banknote, CheckCircle2, DollarSign, Lock, Printer, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function PosShiftReconciliationModal() {
  const [open, setOpen] = React.useState(false);
  const openingFloat = 300.0;
  const cashSales = 1150.0;
  const expectedTotal = openingFloat + cashSales; // $1,450.00

  const [actualCounted, setActualCounted] = React.useState("1450.00");
  const parsedActual = Number.parseFloat(actualCounted) || 0;
  const variance = parsedActual - expectedTotal;

  function handleCloseShift() {
    toast.success("Shift #104 closed and drawer reconciled successfully", {
      description: `Z-Report generated • Cash Variance: ${variance >= 0 ? "+" : ""}$${variance.toFixed(2)}`,
    });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Lock data-icon="inline-start" />
          Close Shift & Drawer
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Banknote className="size-4" />
            </div>
            <DialogTitle>Cash Drawer Reconciliation</DialogTitle>
          </div>
          <DialogDescription>Shift #104 end-of-day cash audit and Z-Report drawer sign-off.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/40 p-3">
            <div className="flex flex-col">
              <span className="text-muted-foreground text-xs">Opening Float</span>
              <span className="font-mono text-base font-semibold text-foreground">${openingFloat.toFixed(2)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-xs">Cash Sales Today</span>
              <span className="font-mono text-base font-semibold text-foreground">${cashSales.toFixed(2)}</span>
            </div>
            <div className="col-span-2 flex items-center justify-between border-t pt-2">
              <span className="text-muted-foreground text-xs font-medium">Expected Drawer Balance</span>
              <span className="font-mono text-base font-bold text-foreground">${expectedTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="actual-counted-cash" className="text-sm font-medium">
              Actual Cash Counted ($)
            </Label>
            <div className="relative">
              <DollarSign className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
              <Input
                id="actual-counted-cash"
                type="number"
                step="0.01"
                className="pl-8 font-mono text-base"
                value={actualCounted}
                onChange={(e) => setActualCounted(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-2">
              {Math.abs(variance) < 0.01 ? (
                <CheckCircle2 className="size-4 text-emerald-500" />
              ) : (
                <AlertCircle className="size-4 text-rose-500" />
              )}
              <span className="text-sm font-medium">Cash Variance</span>
            </div>
            <Badge
              variant="outline"
              className={`font-mono text-sm ${
                Math.abs(variance) < 0.01
                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400"
              }`}
            >
              {variance >= 0 ? "+" : ""}${variance.toFixed(2)} ({Math.abs(variance) < 0.01 ? "Balanced" : "Discrepancy"}
              )
            </Badge>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>Supervisor: Alex Hayes</span>
            </div>
            <span>Terminal #01</span>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <DialogClose asChild>
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleCloseShift}>
            <Printer data-icon="inline-start" />
            Print Z-Report & Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
