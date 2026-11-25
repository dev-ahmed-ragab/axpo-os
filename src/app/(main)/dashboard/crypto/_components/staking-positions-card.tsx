"use client";

import * as React from "react";

import { Coins, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

import { stakingPositions } from "./crypto-data";

export function StakingPositionsCard() {
  const [isClaiming, setIsClaiming] = React.useState(false);

  const handleClaimAll = () => {
    setIsClaiming(true);
    setTimeout(() => {
      setIsClaiming(false);
      toast.success("Staking rewards claim transaction submitted", {
        description: "Claiming $78,357.00 in accrued yield across 3 DeFi protocols.",
      });
    }, 600);
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="leading-none flex items-center gap-2">
          <Coins className="size-4 text-primary" />
          DeFi Staking & Yield Positions
        </CardTitle>
        <CardDescription>Institutional liquid staking, validator nodes, and money market yields.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={handleClaimAll} disabled={isClaiming}>
            <Sparkles data-icon="inline-start" />
            {isClaiming ? "Submitting..." : "Claim Rewards"}
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-3">
        <div className="space-y-3">
          {stakingPositions.map((pos) => (
            <div
              key={pos.id}
              className="bg-muted/40 rounded-lg border p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-muted/60 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{pos.protocol}</span>
                  <Badge variant="secondary" className="text-xs">
                    {pos.asset}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs"
                  >
                    +{pos.apy}% APY
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                  <span>Staked: {pos.stakedAmount}</span>
                  <span>•</span>
                  <span>Terms: {pos.lockPeriod}</span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1 border-t sm:border-t-0 pt-2 sm:pt-0 border-border/50">
                <div className="text-sm font-semibold font-mono tabular-nums">{formatCurrency(pos.usdValue)}</div>
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  +{pos.rewardsPending} accrued ({formatCurrency(pos.rewardsPendingUsd)})
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Accrual footer note */}
        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/60 pt-3">
          <span>
            Weighted Portfolio Yield: <strong>6.4% APY</strong>
          </span>
          <span>
            Next Epoch Distribution in <strong>14h 22m</strong>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
