import { ArrowRight, Briefcase, ExternalLink, Sparkles, UserCheck2, Users2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const pipelineStages = [
  { stage: "Screening", count: 24, percentage: 100, color: "bg-primary" },
  { stage: "Technical", count: 14, percentage: 58, color: "bg-chart-2" },
  { stage: "Executive", count: 7, percentage: 29, color: "bg-chart-3" },
  { stage: "Offer", count: 3, percentage: 12, color: "bg-emerald-500" },
];

const priorityRoles = [
  {
    title: "Principal Distributed Systems Engineer",
    department: "Engineering",
    candidates: 6,
    status: "Offer Extended",
    statusVariant: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Staff Product Designer (Design Systems)",
    department: "Product",
    candidates: 9,
    status: "Final Loop",
    statusVariant: "border-primary/20 bg-primary/10 text-primary",
  },
  {
    title: "Enterprise Solutions Director",
    department: "Sales",
    candidates: 4,
    status: "Technical Test",
    statusVariant: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
];

export function RecruitmentPipeline() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
            <Briefcase className="size-4" />
          </div>
          <div>
            <CardTitle className="leading-none text-base">Talent Acquisition Pipeline</CardTitle>
            <CardDescription className="mt-1 text-xs">
              48 active candidates across 18 open positions • 21.4 days avg time-to-hire
            </CardDescription>
          </div>
        </div>

        <CardAction>
          <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary text-xs">
            <Sparkles className="mr-1 size-3" />
            18 Openings
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {/* Visual funnel stages */}
        <div className="grid grid-cols-4 gap-2 rounded-lg bg-muted/40 p-2.5">
          {pipelineStages.map((item) => (
            <div key={item.stage} className="flex flex-col gap-1 text-center">
              <span className="font-semibold text-foreground text-sm">{item.count}</span>
              <span className="text-muted-foreground text-[11px] truncate">{item.stage}</span>
              <Progress value={item.percentage} className="h-1" />
            </div>
          ))}
        </div>

        {/* Priority open requisitions */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Critical Requisitions</span>
            <span>Candidates</span>
          </div>

          <div className="flex flex-col divide-y divide-border/50">
            {priorityRoles.map((role) => (
              <div key={role.title} className="flex items-center justify-between py-2 first:pt-0 last:pb-0">
                <div className="flex flex-col pr-2">
                  <span className="font-medium text-foreground text-xs leading-snug">{role.title}</span>
                  <div className="flex items-center gap-2 text-muted-foreground text-[11px]">
                    <span>{role.department}</span>
                    <span>•</span>
                    <Badge variant="outline" className={`h-4 px-1.5 text-[10px] ${role.statusVariant}`}>
                      {role.status}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Users2 className="size-3.5" />
                  <span>{role.candidates}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button variant="outline" size="sm" className="w-full">
          <span>Manage ATS & Job Openings</span>
          <ExternalLink data-icon="inline-end" />
        </Button>
      </CardContent>
    </Card>
  );
}
