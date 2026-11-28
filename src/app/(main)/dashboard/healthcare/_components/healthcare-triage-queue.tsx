"use client";

import * as React from "react";

import { AlertTriangle, Clock, RefreshCw, ShieldAlert, Stethoscope } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { initialTriageCases, onDutyPhysicians, type TriageCase } from "./healthcare-data";

export function HealthcareTriageQueue() {
  const [cases, setCases] = React.useState<TriageCase[]>(initialTriageCases);

  const handleAssignEscalate = (triageCase: TriageCase) => {
    setCases((prev) => prev.map((c) => (c.id === triageCase.id ? { ...c, escalated: true } : c)));
    toast.success(`Escalated ${triageCase.patientLabel} (${triageCase.bedNumber})`, {
      description: `Assigned to ${triageCase.attendingPhysician} · ${triageCase.department} response team notified.`,
    });
  };

  const handleResetQueue = () => {
    setCases(initialTriageCases);
    toast.success("ER triage queue refreshed");
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="leading-none">ER Triage &amp; Duty Roster</CardTitle>
        <CardDescription>Priority clinical cases and on-call department specialists.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" onClick={handleResetQueue} aria-label="Refresh triage queue">
            <RefreshCw />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        <div className="space-y-2.5">
          {cases.map((triage) => {
            const isCritical = triage.priority === "Critical";
            const isUrgent = triage.priority === "Urgent";

            return (
              <div
                key={triage.id}
                className={`flex flex-col gap-2 rounded-lg border p-3 transition-all ${
                  isCritical
                    ? "border-rose-500/40 bg-rose-500/5 dark:bg-rose-500/10"
                    : isUrgent
                      ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                      : "border-border/70 bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-md border bg-muted/60 font-mono text-[11px] font-semibold">
                      {triage.bedNumber}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground">{triage.patientLabel}</p>
                      <span className="text-[11px] text-muted-foreground">{triage.department}</span>
                    </div>
                  </div>

                  <Badge
                    variant={isCritical ? "destructive" : "outline"}
                    className={
                      isCritical
                        ? "px-1.5 py-0 text-[10px]"
                        : isUrgent
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0 text-[10px]"
                          : "px-1.5 py-0 text-[10px] text-muted-foreground"
                    }
                  >
                    {triage.priority}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground">{triage.chiefComplaint}</p>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/40">
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {triage.waitTime}
                    </span>
                    <span className="truncate">{triage.attendingPhysician}</span>
                  </div>

                  <Button
                    variant={triage.escalated ? "secondary" : "outline"}
                    size="sm"
                    className="h-7 text-xs shrink-0"
                    onClick={() => handleAssignEscalate(triage)}
                  >
                    {isCritical ? (
                      <ShieldAlert className="size-3.5 mr-1 text-rose-500" />
                    ) : (
                      <AlertTriangle className="size-3.5 mr-1 text-amber-500" />
                    )}
                    {triage.escalated ? "Escalated" : "Assign / Escalate"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* On-Call Specialists */}
        <div className="rounded-lg border bg-muted/20 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <Stethoscope className="size-3.5 text-muted-foreground" />
            <span>On-Call Specialists</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {onDutyPhysicians.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-medium text-foreground">{doc.name}</span>
                  <span className="text-muted-foreground"> · {doc.department}</span>
                </div>
                <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                  {doc.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
