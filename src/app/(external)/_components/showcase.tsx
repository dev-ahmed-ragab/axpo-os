import Link from "next/link";

import { ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Showcase() {
  return (
    <section aria-label="AxpoOS preview">
      <Card
        className="relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all sm:p-8"
        data-landing-dashboard-preview
      >
        {/* Terminal / Browser Chrome Header */}
        <div className="mb-6 flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-red-500/80" />
            <span className="size-3 rounded-full bg-yellow-500/80" />
            <span className="size-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 hidden text-xs font-mono text-muted-foreground sm:inline">
              axpo-os.vercel.app/dashboard/default
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live System Active
            </span>
          </div>
        </div>

        {/* Dashboard Preview Teaser Content */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border bg-background/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Total Enterprise ARR</span>
              <Zap className="size-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight">$284,500</p>
            <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">+18.2% from last quarter</p>
          </div>

          <div className="rounded-lg border bg-background/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Active Workspaces</span>
              <CheckCircle2 className="size-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight">14,820</p>
            <p className="mt-1 text-xs text-muted-foreground">11 vertical modules online</p>
          </div>

          <div className="rounded-lg border bg-background/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Infrastructure Uptime</span>
              <ShieldCheck className="size-4 text-emerald-500" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight">99.98%</p>
            <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Zero downtime incidents</p>
          </div>
        </div>

        {/* Interactive CTA Overlay */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-lg bg-muted/40 p-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium">Explore All 11 Live Vertical Dashboards</p>
            <p className="text-xs text-muted-foreground">
              Instant preview mode enabled. No authentication or login barrier required.
            </p>
          </div>
          <Button asChild size="sm">
            <Link href="/dashboard/default" prefetch={false}>
              Launch Console
              <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </Button>
        </div>
      </Card>
    </section>
  );
}
