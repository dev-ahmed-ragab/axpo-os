"use client";

import * as React from "react";

import { Ban, CheckCircle2, Clock, RefreshCw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { complianceSummaries, initialSecurityIncidents, type SecurityIncident } from "./security-data";

export function SecurityIncidentsQueue() {
  const [incidents, setIncidents] = React.useState<SecurityIncident[]>(initialSecurityIncidents);

  const handleMitigate = (incident: SecurityIncident) => {
    setIncidents((prev) => prev.map((item) => (item.id === incident.id ? { ...item, mitigated: true } : item)));
    toast.success(`Mitigated ${incident.id}: ${incident.title}`, {
      description: `Blocked source ${incident.sourceIp} on ${incident.targetNode}.`,
    });
  };

  const handleReset = () => {
    setIncidents(initialSecurityIncidents);
    toast.success("Threat & CVE triage queue refreshed");
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="leading-none">Threat &amp; CVE Triage Queue</CardTitle>
        <CardDescription>Active security alerts and compliance control status.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" onClick={handleReset} aria-label="Refresh threat queue">
            <RefreshCw />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        <div className="space-y-2.5">
          {incidents.map((incident) => {
            const isCritical = incident.severity === "Critical";
            const isHigh = incident.severity === "High";

            return (
              <div
                key={incident.id}
                className={`flex flex-col gap-2 rounded-lg border p-3 transition-all ${
                  isCritical
                    ? "border-rose-500/40 bg-rose-500/5 dark:bg-rose-500/10"
                    : isHigh
                      ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                      : "border-border/70 bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{incident.title}</p>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {incident.cveOrRule} · {incident.sourceIp}
                    </span>
                  </div>

                  <Badge
                    variant={isCritical ? "destructive" : "outline"}
                    className={
                      isCritical
                        ? "px-1.5 py-0 text-[10px] shrink-0"
                        : isHigh
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0 text-[10px] shrink-0"
                          : "px-1.5 py-0 text-[10px] text-muted-foreground shrink-0"
                    }
                  >
                    {incident.severity}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground truncate">Target: {incident.targetNode}</p>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/40">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Clock className="size-3" />
                    {incident.detectedAt}
                  </span>

                  <Button
                    variant={incident.mitigated ? "secondary" : "outline"}
                    size="sm"
                    className="h-7 text-xs shrink-0"
                    onClick={() => handleMitigate(incident)}
                  >
                    {incident.mitigated ? (
                      <>
                        <CheckCircle2 className="size-3.5 mr-1 text-emerald-500" />
                        Mitigated
                      </>
                    ) : (
                      <>
                        <Ban className="size-3.5 mr-1 text-rose-500" />
                        Mitigate / Block IP
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compliance Summary */}
        <div className="rounded-lg border bg-muted/20 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <ShieldCheck className="size-3.5 text-muted-foreground" />
            <span>Framework Compliance Summary</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {complianceSummaries.map((item) => (
              <div key={item.framework} className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{item.framework}</span>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground tabular-nums">
                    {item.controlsPassed}/{item.controlsTotal}
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      item.status === "Verified"
                        ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[10px] px-1.5 py-0"
                        : "text-[10px] px-1.5 py-0"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
