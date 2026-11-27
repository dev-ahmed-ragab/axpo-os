import { BedDouble, CalendarCheck2, DollarSign, KeyRound, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function HotelKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <DollarSign className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>RevPAR</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$184.50</div>
            <Badge>
              <TrendingUp className="size-3" />
              +14.2%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Revenue per available room</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <KeyRound className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>ADR</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$228.00</div>
            <Badge>
              <TrendingUp className="size-3" />
              +6.8%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Average daily rate per room</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <BedDouble className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Room Occupancy Rate</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">81.2%</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              13/16 rooms
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Across Floors 1–4 inventory</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <CalendarCheck2 className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Today&apos;s Check-ins</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">14 Arrivals</div>
            <Badge variant="outline" className="border-sky-500/30 text-sky-600 dark:text-sky-400">
              Live
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">9 checked in / 5 pending</p>
        </CardContent>
      </Card>
    </div>
  );
}
