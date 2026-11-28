import { Activity, BedDouble, CalendarClock, Stethoscope, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function HealthcareKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <BedDouble className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Bed Occupancy Rate</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">84.4%</div>
            <Badge>
              <TrendingUp className="size-3" />
              +4.2%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">13/16 beds active across Wards A–D</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Activity className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>ER Avg Wait Time</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">11.4 min</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              <TrendingDown className="size-3" />
              -3.1m vs target
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">4 triage active</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <CalendarClock className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Outpatient Appointments</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">142 Today</div>
            <Badge>
              <TrendingUp className="size-3" />
              +9.6%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">18 remaining for afternoon clinic</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Stethoscope className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Active Physicians On-Duty</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">24 Doctors</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              Optimal
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">5 departments covered</p>
        </CardContent>
      </Card>
    </div>
  );
}
