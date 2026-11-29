"use client";

import * as React from "react";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { NewFirewallRuleDrawer } from "./new-firewall-rule-drawer";

export function SecurityHeader() {
  const [environment, setEnvironment] = React.useState("all");

  const handleExport = () => {
    toast.success("Exporting SOC 2 & Security Audit Bundle (ZIP)");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Security &amp; Audit Center</h1>
          <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            SOC Active • 0 Critical Breaches
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          Real-time WAF defense nodes, compliance posture controls, CVE triage queue, and immutable audit ledger.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Select value={environment} onValueChange={setEnvironment}>
          <SelectTrigger size="sm" className="w-44" aria-label="Select security environment">
            <SelectValue placeholder="Environment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Environments</SelectItem>
            <SelectItem value="us-east">Production US-East</SelectItem>
            <SelectItem value="eu-central">EU-Central</SelectItem>
            <SelectItem value="edge-waf">Edge WAF</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" />
          Export Audit Bundle
        </Button>

        <NewFirewallRuleDrawer />
      </div>
    </div>
  );
}
