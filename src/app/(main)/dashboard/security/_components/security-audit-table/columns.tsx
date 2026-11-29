"use client";

import * as React from "react";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import { Ban, Check, CheckCircle2, Clock, Copy, Ellipsis, ShieldAlert, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { AuditSeverity, AuditStatus, SecurityAuditRow } from "./schema";

function formatTime(isoString: string): string {
  try {
    return format(parseISO(isoString), "h:mm a");
  } catch {
    return isoString;
  }
}

function SeverityBadge({ severity }: { severity: AuditSeverity }) {
  switch (severity) {
    case "critical":
      return (
        <Badge variant="destructive" className="text-[11px] capitalize">
          Critical
        </Badge>
      );
    case "high":
      return (
        <Badge
          variant="outline"
          className="border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[11px] capitalize"
        >
          High
        </Badge>
      );
    case "medium":
      return (
        <Badge
          variant="outline"
          className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[11px] capitalize"
        >
          Medium
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="text-muted-foreground text-[11px] capitalize">
          Low
        </Badge>
      );
  }
}

function StatusBadge({ status }: { status: AuditStatus }) {
  switch (status) {
    case "blocked":
      return (
        <Badge variant="outline" className="gap-1.5 border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <Ban className="size-3" />
          Blocked
        </Badge>
      );
    case "mitigated":
      return (
        <Badge
          variant="outline"
          className="gap-1.5 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        >
          <ShieldCheck className="size-3" />
          Mitigated
        </Badge>
      );
    case "investigating":
      return (
        <Badge
          variant="outline"
          className="gap-1.5 border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        >
          <span className="size-1.5 rounded-full bg-amber-500 animate-pulse" />
          Investigating
        </Badge>
      );
    case "verified":
      return (
        <Badge variant="outline" className="gap-1.5 text-muted-foreground">
          <CheckCircle2 className="size-3" />
          Verified
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function CopyableActor({ actor }: { actor: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(actor);
    setCopied(true);
    toast.success("Source IP / actor copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
      <span>{actor}</span>
      <Button
        variant="ghost"
        size="icon"
        className="size-4 shrink-0 text-muted-foreground hover:text-foreground"
        onClick={handleCopy}
        aria-label="Copy source IP or actor"
      >
        {copied ? <Check className="size-2.5 text-emerald-500" /> : <Copy className="size-2.5" />}
      </Button>
    </div>
  );
}

export const securityAuditColumns: ColumnDef<DataTableFeatures, SecurityAuditRow>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Subscribe
          source={table.atoms.rowSelection}
          selector={() =>
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected() && "indeterminate")
          }
        >
          {(checked) => (
            <Checkbox
              checked={checked}
              onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
              aria-label="Select all audit events on this page"
            />
          )}
        </Subscribe>
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Subscribe source={row.table.atoms.rowSelection} selector={(selection) => Boolean(selection?.[row.id])}>
          {(checked) => (
            <Checkbox
              checked={checked}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label={`Select audit event ${row.original.id}`}
            />
          )}
        </Subscribe>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
    size: 40,
  },
  {
    accessorKey: "eventName",
    header: "Security Event",
    cell: ({ row }) => {
      const event = row.original;
      return (
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-sm">{event.eventName}</span>
            <span className="font-mono text-[11px] text-muted-foreground">({event.id})</span>
          </div>
          <CopyableActor actor={event.actorOrIp} />
        </div>
      );
    },
    enableSorting: true,
  },
  {
    id: "search",
    accessorFn: (row) =>
      `${row.id} ${row.eventName} ${row.actorOrIp} ${row.targetResource} ${row.framework} ${row.severity} ${row.status}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "targetResource",
    header: "Target Node",
    cell: ({ row }) => (
      <div className="flex flex-col gap-0.5">
        <span className="text-xs font-medium text-foreground">{row.original.targetResource}</span>
        <span className="text-[11px] text-muted-foreground">{row.original.framework}</span>
      </div>
    ),
    enableSorting: true,
  },
  {
    accessorKey: "severity",
    header: "Severity",
    filterFn: "equalsString",
    cell: ({ row }) => <SeverityBadge severity={row.original.severity} />,
    enableSorting: true,
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "equalsString",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    enableSorting: true,
  },
  {
    accessorKey: "timestamp",
    header: "Time",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5 text-xs tabular-nums font-medium">
        <Clock className="size-3.5 text-muted-foreground" />
        <span>{formatTime(row.original.timestamp)}</span>
      </div>
    ),
    enableSorting: true,
  },
  {
    accessorKey: "details",
    header: "Telemetry Details",
    cell: ({ row }) => {
      const details = row.original.details;
      return details ? (
        <p className="max-w-[200px] truncate text-xs text-muted-foreground" title={details}>
          {details}
        </p>
      ) : (
        <span className="text-xs text-muted-foreground/60">—</span>
      );
    },
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const event = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-7" aria-label="Open audit event actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Actions ({event.id})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => toast.success(`Marked ${event.id} as mitigated`)}>
              <ShieldCheck className="size-4 mr-2 text-emerald-500" />
              Mark Mitigated
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.warning(`Blocked source ${event.actorOrIp} at Edge WAF`)}>
              <ShieldAlert className="size-4 mr-2 text-rose-500" />
              Block Source IP
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(
                  `${event.id}: ${event.eventName} (${event.actorOrIp}) -> ${event.targetResource}`,
                );
                toast.success("Audit log entry copied");
              }}
            >
              <Copy className="size-4 mr-2" />
              Copy Audit Entry
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    size: 48,
    enableSorting: false,
    enableHiding: false,
  },
];
