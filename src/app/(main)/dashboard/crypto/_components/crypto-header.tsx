"use client";

import * as React from "react";

import { Download, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { TransferAssetDrawer } from "./transfer-asset-drawer";

export function CryptoHeader() {
  const [network, setNetwork] = React.useState("all");

  const handleExport = () => {
    toast.success("Exporting digital asset treasury report (PDF/CSV)");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Crypto & Digital Asset Treasury</h1>
          <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            Mainnet • Synced
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          Institutional treasury cockpit, multi-chain gas telemetry, staking yields, and real-time transaction ledger.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="text-muted-foreground hidden items-center gap-1.5 text-xs sm:flex">
          <RefreshCw className="size-3.5" />
          <span>Block #21,840,912</span>
        </div>

        <Select value={network} onValueChange={setNetwork}>
          <SelectTrigger size="sm" className="w-36">
            <SelectValue placeholder="Network" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Networks</SelectItem>
            <SelectItem value="ethereum">Ethereum</SelectItem>
            <SelectItem value="solana">Solana</SelectItem>
            <SelectItem value="arbitrum">Arbitrum</SelectItem>
            <SelectItem value="polygon">Polygon</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" />
          Export
        </Button>

        <TransferAssetDrawer />
      </div>
    </div>
  );
}
