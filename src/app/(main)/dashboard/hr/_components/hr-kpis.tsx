import { Briefcase, Clock, DollarSign, TrendingDown, TrendingUp, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function HrKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Users className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Total Headcount</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">1,284</div>
            <Badge>
              <TrendingUp className="size-3" />
              +4.8%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">142 additions vs last fiscal quarter</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <DollarSign className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Monthly Payroll</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$2.14M</div>
            <Badge>
              <TrendingUp className="size-3" />
              +1.2%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">98.2% budget utilization target</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Briefcase className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Retention Index</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">95.2%</div>
            <Badge>
              <TrendingUp className="size-3" />
              +0.6%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Voluntary attrition remains below 2%</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Clock className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Avg. Time-To-Hire</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">21.4 d</div>
            <Badge>
              <TrendingDown className="size-3" />
              -3.2d
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">18 open positions across all hubs</p>
        </CardContent>
      </Card>
    </div>
  );
}
