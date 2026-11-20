import { Code2, HeartHandshake, Layers, Megaphone, ShieldCheck, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const departments = [
  {
    name: "Engineering",
    count: 514,
    percentage: 40,
    openRoles: 8,
    colorClass: "bg-primary",
    icon: Code2,
  },
  {
    name: "Product & Design",
    count: 231,
    percentage: 18,
    openRoles: 4,
    colorClass: "bg-chart-2",
    icon: Layers,
  },
  {
    name: "Enterprise Sales",
    count: 205,
    percentage: 16,
    openRoles: 3,
    colorClass: "bg-chart-3",
    icon: TrendingUp,
  },
  {
    name: "Growth & Marketing",
    count: 141,
    percentage: 11,
    openRoles: 1,
    colorClass: "bg-chart-4",
    icon: Megaphone,
  },
  {
    name: "SecOps & Infrastructure",
    count: 115,
    percentage: 9,
    openRoles: 1,
    colorClass: "bg-chart-5",
    icon: ShieldCheck,
  },
  {
    name: "People Ops & Legal",
    count: 78,
    percentage: 6,
    openRoles: 1,
    colorClass: "bg-muted-foreground",
    icon: HeartHandshake,
  },
];

export function DepartmentDistribution() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="leading-none">Department Distribution</CardTitle>
        <CardDescription className="mt-1.5">
          Workforce allocation and open requisitions across functional pillars.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {/* Multi-segment stacked progress bar */}
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted/60">
          {departments.map((dept) => (
            <div
              key={dept.name}
              style={{ width: `${dept.percentage}%` }}
              className={`h-full ${dept.colorClass} transition-all`}
              title={`${dept.name}: ${dept.count} (${dept.percentage}%)`}
            />
          ))}
        </div>

        <div className="flex flex-col divide-y divide-border/60">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <div key={dept.name} className="flex items-center justify-between py-2.5 first:pt-1 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="flex size-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <Icon className="size-3.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground text-sm">{dept.name}</span>
                    <span className="text-muted-foreground text-xs">
                      {dept.count} members • {dept.percentage}% share
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="hidden w-20 flex-col gap-1 sm:flex">
                    <Progress value={dept.percentage} className="h-1.5" />
                  </div>
                  <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                    {dept.openRoles} open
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
