import { Banknote, CreditCard, DollarSign, ShoppingBag, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function PosKpis() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <DollarSign className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Today's Net Sales</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$8,420.50</div>
            <Badge>
              <TrendingUp className="size-3" />
              +14.2%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">vs $7,370.00 prior business day</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <ShoppingBag className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Register Tickets</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">164</div>
            <Badge>
              <TrendingUp className="size-3" />
              +8.5%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Average ticket size: $51.34</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Banknote className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Cash in Drawer</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$1,450.00</div>
            <Badge>
              <TrendingUp className="size-3" />
              +5.2%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">$300.00 opening float • Balanced</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <CreditCard className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Card & Contactless</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">78.4%</div>
            <Badge>
              <TrendingUp className="size-3" />
              +3.1%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Card & Apple Pay volume share</p>
        </CardContent>
      </Card>
    </div>
  );
}
