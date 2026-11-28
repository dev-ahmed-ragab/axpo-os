"use client";

import * as React from "react";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Ellipsis,
  Phone,
  Stethoscope,
  UserCheck,
  XCircle,
} from "lucide-react";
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

import type { AppointmentStatus, HealthcareAppointmentRow, HealthcareDepartmentOption } from "./schema";

function formatTime(isoString: string): string {
  try {
    return format(parseISO(isoString), "h:mm a");
  } catch {
    return isoString;
  }
}

function StatusBadge({ status }: { status: AppointmentStatus }) {
  switch (status) {
    case "scheduled":
      return (
        <Badge
          variant="outline"
          className="gap-1.5 border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        >
          <span className="size-1.5 rounded-full bg-amber-500" />
          Scheduled
        </Badge>
      );
    case "in-consultation":
      return (
        <Badge variant="outline" className="gap-1.5 border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400">
          <span className="size-1.5 rounded-full bg-sky-500 animate-pulse" />
          In Consultation
        </Badge>
      );
    case "admitted":
      return (
        <Badge
          variant="outline"
          className="gap-1.5 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Admitted
        </Badge>
      );
    case "completed":
      return (
        <Badge variant="outline" className="gap-1.5 text-muted-foreground">
          <CheckCircle2 className="size-3" />
          Completed
        </Badge>
      );
    case "cancelled":
      return (
        <Badge variant="outline" className="gap-1.5 border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <XCircle className="size-3" />
          Cancelled
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function DepartmentBadge({ department }: { department: HealthcareDepartmentOption }) {
  switch (department) {
    case "Emergency (ER)":
      return (
        <Badge variant="outline" className="font-normal text-xs border-rose-500/30 text-rose-600 dark:text-rose-400">
          Emergency (ER)
        </Badge>
      );
    case "Cardiology":
      return (
        <Badge variant="outline" className="font-normal text-xs border-sky-500/30 text-sky-600 dark:text-sky-400">
          Cardiology
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="font-normal text-xs">
          {department}
        </Badge>
      );
  }
}

function CopyablePhone({ phone }: { phone: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(phone);
    setCopied(true);
    toast.success("Patient phone copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-1 text-muted-foreground text-xs">
      <Phone className="size-3 shrink-0" />
      <span>{phone}</span>
      <Button
        variant="ghost"
        size="icon"
        className="size-4 shrink-0 text-muted-foreground hover:text-foreground"
        onClick={handleCopy}
        aria-label="Copy phone number"
      >
        {copied ? <Check className="size-2.5 text-emerald-500" /> : <Copy className="size-2.5" />}
      </Button>
    </div>
  );
}

export const healthcareAppointmentsColumns: ColumnDef<DataTableFeatures, HealthcareAppointmentRow>[] = [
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
              aria-label="Select all appointments on this page"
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
              aria-label={`Select appointment ${row.original.id}`}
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
    accessorKey: "patientName",
    header: "Patient",
    cell: ({ row }) => {
      const appt = row.original;
      return (
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-sm">{appt.patientName}</span>
            <span className="font-mono text-[11px] text-muted-foreground">({appt.patientId})</span>
            {appt.urgent && (
              <Badge variant="destructive" className="gap-1 px-1 py-0 text-[10px]">
                <AlertTriangle className="size-2.5" />
                Urgent
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CopyablePhone phone={appt.phone} />
            <span className="text-muted-foreground text-xs hidden sm:inline">•</span>
            <span className="text-muted-foreground text-xs hidden sm:inline">{appt.email}</span>
          </div>
        </div>
      );
    },
    enableSorting: true,
  },
  {
    id: "search",
    accessorFn: (row) =>
      `${row.id} ${row.patientName} ${row.patientId} ${row.phone} ${row.email} ${row.department} ${row.physician} ${row.status}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "department",
    header: "Department",
    filterFn: "equalsString",
    cell: ({ row }) => <DepartmentBadge department={row.original.department} />,
    enableSorting: true,
  },
  {
    accessorKey: "physician",
    header: "Attending Physician",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5 text-xs font-medium">
        <Stethoscope className="size-3.5 text-muted-foreground" />
        <span>{row.original.physician}</span>
      </div>
    ),
    enableSorting: true,
  },
  {
    accessorKey: "appointmentType",
    header: "Visit Type",
    cell: ({ row }) => <span className="text-xs text-muted-foreground">{row.original.appointmentType}</span>,
    enableSorting: true,
  },
  {
    accessorKey: "scheduledTime",
    header: "Time",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5 text-xs tabular-nums font-medium">
        <Clock className="size-3.5 text-muted-foreground" />
        <span>{formatTime(row.original.scheduledTime)}</span>
      </div>
    ),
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
    accessorKey: "notes",
    header: "Clinical Notes",
    cell: ({ row }) => {
      const notes = row.original.notes;
      return notes ? (
        <p className="max-w-[180px] truncate text-xs text-muted-foreground" title={notes}>
          {notes}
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
      const appt = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-7" aria-label="Open appointment actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Actions ({appt.id})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {appt.status === "scheduled" && (
              <DropdownMenuItem onClick={() => toast.success(`Checked in ${appt.patientName} for ${appt.physician}`)}>
                <UserCheck className="size-4 mr-2 text-emerald-500" />
                Start Consultation
              </DropdownMenuItem>
            )}
            {appt.status === "in-consultation" && (
              <DropdownMenuItem onClick={() => toast.success(`Marked ${appt.id} consultation completed`)}>
                <CheckCircle2 className="size-4 mr-2 text-sky-500" />
                Complete Visit
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(
                  `${appt.id}: ${appt.patientName} (${appt.patientId}) · ${appt.department} with ${appt.physician}`,
                );
                toast.success("Appointment details copied");
              }}
            >
              <Copy className="size-4 mr-2" />
              Copy Details
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => toast.warning(`Appointment ${appt.id} cancelled`)}
              className="text-destructive focus:text-destructive"
            >
              <XCircle className="size-4 mr-2" />
              Cancel Appointment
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
