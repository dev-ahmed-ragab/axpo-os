"use client";

import * as React from "react";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Ellipsis,
  Phone,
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

import type { HotelReservationRow, HotelReservationStatus, HotelRoomType } from "./schema";

function StatusBadge({ status }: { status: HotelReservationStatus }) {
  switch (status) {
    case "confirmed":
      return (
        <Badge
          variant="outline"
          className="gap-1.5 border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        >
          <span className="size-1.5 rounded-full bg-amber-500" />
          Confirmed
        </Badge>
      );
    case "checked-in":
      return (
        <Badge variant="outline" className="gap-1.5 border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400">
          <span className="size-1.5 rounded-full bg-sky-500 animate-pulse" />
          Checked In
        </Badge>
      );
    case "checked-out":
      return (
        <Badge variant="outline" className="gap-1.5 text-muted-foreground">
          <CheckCircle2 className="size-3" />
          Checked Out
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

function RoomTypeBadge({ roomType }: { roomType: HotelRoomType }) {
  switch (roomType) {
    case "Presidential Penthouse":
      return (
        <Badge variant="outline" className="font-normal text-xs border-amber-500/30 text-amber-600 dark:text-amber-400">
          Presidential Penthouse
        </Badge>
      );
    case "Executive Suite":
      return (
        <Badge variant="outline" className="font-normal text-xs border-sky-500/30 text-sky-600 dark:text-sky-400">
          Executive Suite
        </Badge>
      );
    case "Deluxe":
      return (
        <Badge variant="secondary" className="font-normal text-xs">
          Deluxe
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="font-normal text-xs text-muted-foreground">
          Standard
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

export const hotelReservationsColumns: ColumnDef<DataTableFeatures, HotelReservationRow>[] = [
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
              aria-label="Select all bookings on this page"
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
              aria-label={`Select booking ${row.original.id}`}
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
      const booking = row.original;
      return (
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-sm">{booking.guestName}</span>
            {booking.vip && (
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
            <CopyablePhone phone={booking.phone} />
            <span className="text-muted-foreground text-xs hidden sm:inline">•</span>
            <span className="text-muted-foreground text-xs hidden sm:inline">{booking.email}</span>
          </div>
        </div>
      );
    },
    enableSorting: true,
  },
  {
    id: "search",
    accessorFn: (row) =>
      `${row.id} ${row.guestName} ${row.phone} ${row.email} ${row.roomType} Room ${row.roomNumber} ${row.status}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "roomNumber",
    header: "Room & Type",
    cell: ({ row }) => {
      const { roomNumber, roomType } = row.original;
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-md border bg-muted/50 font-mono text-xs font-semibold">
            {roomNumber}
          </div>
          <RoomTypeBadge roomType={roomType} />
        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "roomType",
    header: "Room Type",
    filterFn: "equalsString",
    enableHiding: true,
  },
  {
    accessorKey: "checkInDate",
    header: "Stay Dates",
    cell: ({ row }) => {
      const { checkInDate, checkOutDate, nights } = row.original;
      return (
        <div className="flex flex-col gap-0.5 text-xs tabular-nums">
          <div className="flex items-center gap-1 font-medium">
            <Calendar className="size-3 text-muted-foreground" />
            <span>
              {checkInDate} → {checkOutDate}
            </span>
          </div>
          <span className="text-muted-foreground pl-4">
            {nights} {nights === 1 ? "Night" : "Nights"}
          </span>
        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "totalAmount",
    header: "Total",
    cell: ({ row }) => (
      <span className="font-medium tabular-nums">${row.original.totalAmount.toLocaleString()}.00</span>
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
    accessorKey: "specialRequests",
    header: "Notes",
    cell: ({ row }) => {
      const notes = row.original.specialRequests;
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
      const booking = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-7" aria-label="Open booking actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Actions ({booking.id})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {booking.status === "confirmed" && (
              <DropdownMenuItem
                onClick={() => toast.success(`Checked in ${booking.guestName} to Room ${booking.roomNumber}`)}
              >
                <UserCheck className="size-4 mr-2 text-emerald-500" />
                Check-In Guest
              </DropdownMenuItem>
            )}
            {booking.status === "checked-in" && (
              <DropdownMenuItem
                onClick={() => toast.success(`Checked out ${booking.guestName} from Room ${booking.roomNumber}`)}
              >
                <BedDouble className="size-4 mr-2 text-sky-500" />
                Check-Out Guest
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(
                  `Booking ${booking.id}: ${booking.guestName} · Room ${booking.roomNumber} (${booking.checkInDate} to ${booking.checkOutDate})`,
                );
                toast.success("Booking details copied");
              }}
            >
              <Copy className="size-4 mr-2" />
              Copy Details
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => toast.warning(`Booking ${booking.id} cancelled`)}
              className="text-destructive focus:text-destructive"
            >
              <XCircle className="size-4 mr-2" />
              Cancel Booking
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
