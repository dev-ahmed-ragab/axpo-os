import { Armchair, DollarSign, Flame, TrendingDown, TrendingUp, Users, UtensilsCrossed } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function RestaurantKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      {/* 1. Dining Revenue */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <DollarSign className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Today's Dining Revenue</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$12,840.00</div>
            <Badge>
              <TrendingUp className="size-3" />
              +18.4%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">$51.77 avg cover · 248 orders</p>
        </CardContent>
      </Card>

      {/* 2. Guest Covers */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Users className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Guest Covers Today</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">248 Covers</div>
            <Badge>
              <TrendingUp className="size-3" />
              +12.5%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">18 covers currently waiting</p>
        </CardContent>
      </Card>

      {/* 3. Table Occupancy Rate */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Armchair className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Table Occupancy Rate</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">78.5%</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              Optimal
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">12 of 16 tables active · 58m avg turn</p>
        </CardContent>
      </Card>

      {/* 4. Kitchen Prep Time */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Flame className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Kitchen Avg Prep Time</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">14.2 min</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              <TrendingDown className="size-3" />
              -2.8m
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Target: &lt;18 min · 3 active tickets</p>
        </CardContent>
      </Card>
    </div>
  );
}
