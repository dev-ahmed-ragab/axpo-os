import { TrendingDown, TrendingUp } from "lucide-react";

import { SimpleIcon } from "@/components/simple-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

import { cryptoAssets } from "./crypto-data";

export function AssetAllocation() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="leading-none">Asset Allocation</CardTitle>
        <CardDescription>Distribution across 6 active treasury reserve assets and stablecoins.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5">
        {/* Multi-Segment Stacked Progress Bar */}
        <div className="space-y-2">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted/60">
            {cryptoAssets.map((asset) => (
              <div
                key={asset.symbol}
                style={{ width: `${asset.allocationPercentage}%` }}
                className={`h-full ${asset.colorClass} transition-all`}
                title={`${asset.name}: ${asset.allocationPercentage}% (${formatCurrency(asset.usdValue)})`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {cryptoAssets.map((asset) => (
              <div key={asset.symbol} className="flex items-center gap-1.5">
                <span className={`size-2 rounded-full ${asset.colorClass}`} />
                <span>
                  {asset.symbol} {asset.allocationPercentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Asset Holdings Breakdown List */}
        <div className="divide-y divide-border/60">
          {cryptoAssets.map((asset) => {
            const isPositive = asset.change24h >= 0;
            return (
              <div key={asset.symbol} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-md border shrink-0">
                    <SimpleIcon icon={asset.icon} className="size-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium">{asset.name}</span>
                      <span className="text-muted-foreground text-xs">{asset.symbol}</span>
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {asset.balance.toLocaleString()} {asset.symbol} @ {formatCurrency(asset.price)}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="text-sm font-semibold tabular-nums font-mono">{formatCurrency(asset.usdValue)}</span>
                  <Badge
                    variant="outline"
                    className={`h-4.5 px-1.5 text-[11px] gap-0.5 ${
                      isPositive
                        ? "border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                        : "border-rose-500/20 text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {isPositive ? <TrendingUp className="size-2.5" /> : <TrendingDown className="size-2.5" />}
                    {isPositive ? `+${asset.change24h}%` : `${asset.change24h}%`}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
