import { FileCheck2, ShieldAlert, ShieldCheck, TrendingDown, TrendingUp, Zap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SecurityKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <ShieldCheck className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Security Posture Score</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">96.4%</div>
            <Badge>
              <TrendingUp className="size-3" />
              +2.1%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">SOC 2 &amp; ISO 27001 verified</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Zap className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Blocked Threats (24h)</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">14,820</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              <TrendingDown className="size-3" />
              -18.5%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">WAF &amp; DDoS edge mitigation</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <ShieldAlert className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Open Vulnerabilities</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">3 Low</div>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              Optimal
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">0 Critical · 0 High CVEs</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <FileCheck2 className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Compliance Controls</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">142 / 145</div>
            <Badge variant="outline" className="border-sky-500/30 text-sky-600 dark:text-sky-400">
              97.9%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">3 scheduled reviews this week</p>
        </CardContent>
      </Card>
    </div>
  );
}
