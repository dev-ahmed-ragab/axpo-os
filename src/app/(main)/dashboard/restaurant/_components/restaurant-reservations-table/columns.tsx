"use client";

import * as React from "react";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  Ellipsis,
  Phone,
  UserCheck,
  Users,
  UtensilsCrossed,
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

import type { ReservationRow, ReservationStatus, SeatingZone } from "./schema";

function formatTime(isoString: string): string {
  try {
    return format(parseISO(isoString), "h:mm a");
  } catch {
    return isoString;
  }
}

function StatusBadge({ status }: { status: ReservationStatus }) {
  switch (status) {
    case "confirmed":
      return (
        <Badge
          variant="outline"
          className="gap-1.5 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Confirmed
        </Badge>
      );
    case "seated":
      return (
        <Badge variant="outline" className="gap-1.5 border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400">
          <span className="size-1.5 rounded-full bg-sky-500 animate-pulse" />
          Seated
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

function ZoneBadge({ zone }: { zone: SeatingZone }) {
  switch (zone) {
    case "Main Dining":
      return (
        <Badge variant="secondary" className="font-normal text-xs">
          Main Dining
        </Badge>
      );
    case "Patio & Garden":
      return (
        <Badge
          variant="outline"
          className="font-normal text-xs text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
        >
          Patio & Garden
        </Badge>
      );
    case "Lounge & Bar":
      return (
        <Badge variant="outline" className="font-normal text-xs text-amber-600 dark:text-amber-400 border-amber-500/20">
          Lounge & Bar
        </Badge>
      );
    default:
      return <Badge variant="outline">{zone}</Badge>;
  }
}

function CopyablePhone({ phone }: { phone: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(phone);
    setCopied(true);
    toast.success("Guest phone copied to clipboard");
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

export const restaurantReservationsColumns: ColumnDef<DataTableFeatures, ReservationRow>[] = [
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
              aria-label="Select all reservations on this page"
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
              aria-label={`Select reservation ${row.original.id}`}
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
    accessorKey: "guestName",
    header: "Guest",
    cell: ({ row }) => {
      const reservation = row.original;
      return (
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-sm">{reservation.guestName}</span>
            {reservation.vip && (
              <Badge
                variant="outline"
                className="gap-1 border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1 py-0 text-[10px]"
              >
                <Crown className="size-2.5" />
                VIP
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CopyablePhone phone={reservation.phone} />
            <span className="text-muted-foreground text-xs hidden sm:inline">•</span>
            <span className="text-muted-foreground text-xs hidden sm:inline">{reservation.email}</span>
          </div>
        </div>
      );
    },
    enableSorting: true,
  },
  {
    id: "search",
    accessorFn: (row) =>
      `${row.id} ${row.guestName} ${row.phone} ${row.email} ${row.zone} Table ${row.tableNumber} T${row.tableNumber} ${row.status} ${row.server ?? ""}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "partySize",
    header: "Party Size",
    cell: ({ row }) => {
      const size = row.original.partySize;
      return (
        <div className="flex items-center gap-1.5 font-medium tabular-nums">
          <Users className="size-3.5 text-muted-foreground" />
          <span>
            {size} {size === 1 ? "Guest" : "Guests"}
          </span>
        </div>
      );
    },
    enableSorting: true,
  },
  {
    id: "table",
    header: "Table & Zone",
    cell: ({ row }) => {
      const { tableNumber, zone } = row.original;
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-md border bg-muted/50 font-mono text-xs font-semibold">
            T{tableNumber.toString().padStart(2, "0")}
          </div>
          <ZoneBadge zone={zone} />
        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "zone",
    header: "Zone",
    filterFn: "equalsString",
    enableHiding: true,
  },
  {
    accessorKey: "reservationTime",
    header: "Time",
    cell: ({ row }) => {
      const timeStr = row.original.reservationTime;
      return (
        <div className="flex items-center gap-1.5 text-xs tabular-nums font-medium">
          <Clock className="size-3.5 text-muted-foreground" />
          <span>{formatTime(timeStr)}</span>
        </div>
      );
    },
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
    accessorKey: "server",
    header: "Server",
    cell: ({ row }) => {
      const server = row.original.server;
      return server ? (
        <span className="text-xs font-medium text-foreground">{server}</span>
      ) : (
        <span className="text-xs text-muted-foreground">Unassigned</span>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "specialRequests",
    header: "Notes & Requests",
    cell: ({ row }) => {
      const notes = row.original.specialRequests;
      return notes ? (
        <p className="max-w-[200px] truncate text-xs text-muted-foreground" title={notes}>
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
      const reservation = row.original;

      const handleSeatGuest = () => {
        toast.success(`Guest ${reservation.guestName} seated at Table ${reservation.tableNumber}`);
      };

      const handleMarkCompleted = () => {
        toast.success(`Reservation ${reservation.id} for ${reservation.guestName} marked completed`);
      };

      const handleCancel = () => {
        toast.warning(`Reservation ${reservation.id} cancelled`);
      };

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-7" aria-label="Open reservation actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Actions ({reservation.id})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {reservation.status === "confirmed" && (
              <DropdownMenuItem onClick={handleSeatGuest}>
                <UserCheck className="size-4 mr-2 text-emerald-500" />
                Seat Guest
              </DropdownMenuItem>
            )}
            {reservation.status === "seated" && (
              <DropdownMenuItem onClick={handleMarkCompleted}>
                <UtensilsCrossed className="size-4 mr-2 text-sky-500" />
                Mark Completed
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(
                  `Reservation ${reservation.id}: ${reservation.guestName} (${reservation.partySize} guests) at Table ${reservation.tableNumber}`,
                );
                toast.success("Reservation details copied");
              }}
            >
              <Copy className="size-4 mr-2" />
              Copy Details
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleCancel} className="text-destructive focus:text-destructive">
              <XCircle className="size-4 mr-2" />
              Cancel Reservation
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
