import { Activity, Fuel, Gauge, Zap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { networkGasMetrics } from "./crypto-data";

export function NetworkGasCard() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="leading-none flex items-center gap-2">
              <Fuel className="size-4 text-primary" />
              Multi-Chain Network Telemetry & Gas
            </CardTitle>
            <CardDescription>
              Live block congestion indices, throughput velocity, and average fee benchmarks.
            </CardDescription>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Live Stream</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {networkGasMetrics.map((net) => (
            <div
              key={net.chainId}
              className="bg-muted/40 rounded-lg border p-3 flex flex-col justify-between gap-3 hover:bg-muted/60 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold">{net.name}</span>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                      {net.badge}
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{net.tpsOrLatency}</span>
                </div>

                <Badge
                  variant="outline"
                  className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs capitalize"
                >
                  {net.status}
                </Badge>
              </div>

              <div className="flex items-end justify-between border-t border-border/50 pt-2">
                <div>
                  <div className="text-[11px] text-muted-foreground">Standard / Fast</div>
                  <div className="text-sm font-mono font-medium tabular-nums">
                    {net.standardGwei} / {net.fastGwei} {net.chainId === "solana" ? "lamports" : "Gwei"}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] text-muted-foreground">Est. Base Tx</div>
                  <div className="text-xs font-mono font-medium text-foreground">{net.avgFeeUsd}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Congestion Summary Banner */}
        <div className="bg-primary/5 rounded-lg border border-primary/20 p-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Zap className="size-4 text-primary shrink-0" />
            <span className="text-muted-foreground">
              Treasury execution routing recommendation:{" "}
              <strong className="text-foreground">Optimal window active</strong>. L2 rollup gas is currently 98% cheaper
              than Ethereum L1.
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
