"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import {
  Banknote,
  CircleDot,
  CreditCard,
  Ellipsis,
  Printer,
  Receipt,
  RotateCcw,
  Smartphone,
  UserRound,
} from "lucide-react";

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

import type { PosOrderRow } from "./schema";

function getPaymentBadge(method: PosOrderRow["paymentMethod"]) {
  switch (method) {
    case "Credit Card":
      return (
        <Badge variant="outline" className="text-muted-foreground gap-1.5 px-2 py-0.5">
          <CreditCard className="size-3" />
          Card
        </Badge>
      );
    case "Cash":
      return (
        <Badge variant="outline" className="text-muted-foreground gap-1.5 px-2 py-0.5">
          <Banknote className="size-3 text-emerald-500" />
          Cash
        </Badge>
      );
    case "Apple Pay":
      return (
        <Badge variant="outline" className="text-muted-foreground gap-1.5 px-2 py-0.5">
          <Smartphone className="size-3 text-primary" />
          Digital
        </Badge>
      );
    case "Split":
      return (
        <Badge variant="outline" className="text-muted-foreground gap-1.5 px-2 py-0.5">
          <CreditCard className="size-3" />
          Split
        </Badge>
      );
    default:
      return <Badge variant="outline">{method}</Badge>;
  }
}

export const posOrdersColumns: ColumnDef<DataTableFeatures, PosOrderRow>[] = [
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
              aria-label="Select all orders on this page"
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
              aria-label={`Select order ${row.original.id}`}
            />
          )}
        </Subscribe>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "Ticket #",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-mono text-sm font-semibold tracking-tight text-foreground">{row.original.id}</span>
        <span className="text-muted-foreground text-xs leading-none">{row.original.time}</span>
      </div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "customer",
    header: "Customer",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <span className="bg-muted flex size-7 shrink-0 items-center justify-center rounded-md border">
          <UserRound className="text-muted-foreground size-3.5" />
        </span>
        <span className="text-sm font-medium text-foreground">{row.original.customer}</span>
      </div>
    ),
  },
  {
    id: "search",
    accessorFn: (row) => `${row.id} ${row.customer} ${row.itemsSummary} ${row.paymentMethod}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "itemsSummary",
    header: "Items Purchased",
    cell: ({ row }) => (
      <div className="flex max-w-[260px] items-center gap-2">
        <span className="truncate text-sm text-muted-foreground" title={row.original.itemsSummary}>
          {row.original.itemsSummary}
        </span>
        <Badge variant="secondary" className="h-4.5 px-1 text-[11px]">
          {row.original.itemCount}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "paymentMethod",
    header: "Payment",
    filterFn: "equalsString",
    cell: ({ row }) => getPaymentBadge(row.original.paymentMethod),
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "equalsString",
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <Badge variant="outline" className="text-muted-foreground gap-1.5 px-2 py-0.5">
          <CircleDot
            className={`size-2.5 ${
              status === "Completed"
                ? "text-emerald-500 fill-emerald-500"
                : status === "Refunded"
                  ? "text-rose-500 fill-rose-500"
                  : "text-amber-500 fill-amber-500"
            }`}
          />
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "total",
    id: "total",
    header: "Total",
    cell: ({ row }) => (
      <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
        ${row.original.total.toFixed(2)}
      </span>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const order = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="size-8" aria-label="Open order actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Ticket {order.id}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Receipt className="mr-2 size-4" />
              View Digital Receipt
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Printer className="mr-2 size-4" />
              Reprint Ticket
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <RotateCcw className="mr-2 size-4" />
              Process Refund
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
