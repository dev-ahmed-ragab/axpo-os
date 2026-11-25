import { Fuel, Percent, TrendingUp, Vault } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CryptoKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      {/* 1. Treasury Valuation */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Vault className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Treasury Net Worth</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$3,482,910.45</div>
            <Badge>
              <TrendingUp className="size-3" />
              +8.4%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">+$270,120 vs 30-day baseline</p>
        </CardContent>
      </Card>

      {/* 2. 24h Realized PnL */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <TrendingUp className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>24h Realized PnL</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">+$142,650.00</div>
            <Badge>
              <TrendingUp className="size-3" />
              +4.1%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Daily yield across liquid vaults</p>
        </CardContent>
      </Card>

      {/* 3. Staked Positions */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Percent className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Staked & Earning Yield</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$1,820,400.00</div>
            <Badge variant="secondary">52.2% Total</Badge>
          </div>
          <p className="text-muted-foreground text-sm">6.4% weighted avg APY</p>
        </CardContent>
      </Card>

      {/* 4. Multi-Chain Gas Index */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Fuel className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Network Gas Index</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">14 Gwei</div>
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-600 dark:text-emerald-400">
              Optimal
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">-35% congestion vs 7d avg</p>
        </CardContent>
      </Card>
    </div>
  );
}
