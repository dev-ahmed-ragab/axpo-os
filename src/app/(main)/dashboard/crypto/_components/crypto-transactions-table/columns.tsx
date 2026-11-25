"use client";

import * as React from "react";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  CircleDot,
  Coins,
  Copy,
  Ellipsis,
  ExternalLink,
  FileText,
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

import type { TransactionRow, TransactionStatus, TransactionType } from "./schema";

function formatUsd(val: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
}

function truncateMiddle(str: string, lead = 6, tail = 4): string {
  if (str.length <= lead + tail) return str;
  return `${str.slice(0, lead)}...${str.slice(-tail)}`;
}

function CopyableText({ text, display, label }: { text: string; display?: string; label?: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(`${label ?? "Value"} copied to clipboard`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-1">
      <span className="font-mono text-xs">{display ?? truncateMiddle(text)}</span>
      <Button
        variant="ghost"
        size="icon"
        className="size-5 shrink-0 text-muted-foreground hover:text-foreground"
        onClick={handleCopy}
        aria-label={`Copy ${label ?? "value"}`}
      >
        {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
      </Button>
    </div>
  );
}

function TypeBadge({ type }: { type: TransactionType }) {
  switch (type) {
    case "receive":
      return (
        <Badge
          variant="outline"
          className="gap-1 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        >
          <ArrowDownLeft className="size-3 shrink-0" />
          Receive
        </Badge>
      );
    case "send":
      return (
        <Badge variant="outline" className="gap-1 border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <ArrowUpRight className="size-3 shrink-0" />
          Send
        </Badge>
      );
    case "swap":
      return (
        <Badge variant="outline" className="gap-1 border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400">
          <ArrowLeftRight className="size-3 shrink-0" />
          Swap
        </Badge>
      );
    case "reward":
      return (
        <Badge
          variant="outline"
          className="gap-1 border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400"
        >
          <Coins className="size-3 shrink-0" />
          Reward
        </Badge>
      );
  }
}

function StatusBadge({ status }: { status: TransactionStatus }) {
  switch (status) {
    case "confirmed":
      return (
        <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-muted-foreground">
          <CircleDot className="size-2.5 fill-emerald-500 text-emerald-500" />
          Confirmed
        </Badge>
      );
    case "pending":
      return (
        <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-muted-foreground">
          <CircleDot className="size-2.5 animate-pulse fill-amber-500 text-amber-500" />
          Pending
        </Badge>
      );
    case "failed":
      return (
        <Badge variant="outline" className="gap-1.5 px-2 py-0.5 text-muted-foreground">
          <CircleDot className="size-2.5 fill-rose-500 text-rose-500" />
          Failed
        </Badge>
      );
  }
}

export const cryptoTransactionsColumns: ColumnDef<DataTableFeatures, TransactionRow>[] = [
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
              aria-label="Select all transactions on this page"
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
              aria-label={`Select transaction ${row.original.id}`}
            />
          )}
        </Subscribe>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "type",
    header: "Type",
    filterFn: "equalsString",
    cell: ({ row }) => <TypeBadge type={row.original.type} />,
  },
  {
    accessorKey: "hash",
    header: "Tx Hash",
    cell: ({ row }) => <CopyableText text={row.original.hash} label="Transaction hash" />,
  },
  {
    id: "search",
    accessorFn: (row) => `${row.id} ${row.hash} ${row.address} ${row.asset} ${row.network} ${row.type} ${row.status}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "asset",
    header: "Asset & Network",
    cell: ({ row }) => (
      <div className="grid gap-0.5">
        <span className="text-sm font-semibold">{row.original.asset}</span>
        <span className="text-xs text-muted-foreground">{row.original.network}</span>
      </div>
    ),
  },
  {
    accessorKey: "network",
    header: "Network",
    filterFn: "equalsString",
    enableHiding: true,
  },
  {
    accessorKey: "address",
    header: "Counterparty",
    cell: ({ row }) => <CopyableText text={row.original.address} label="Address" />,
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount & Value</div>,
    cell: ({ row }) => {
      const { type, amount, asset, valueUsd } = row.original;
      const isPositive = type === "receive" || type === "reward";
      const isNegative = type === "send";
      const sign = isPositive ? "+" : isNegative ? "-" : "";
      const colorClass = isPositive
        ? "text-emerald-600 dark:text-emerald-400"
        : isNegative
          ? "text-foreground font-medium"
          : "text-foreground";

      return (
        <div className="grid text-right">
          <span className={`font-mono text-sm tabular-nums font-medium ${colorClass}`}>
            {sign}
            {amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 6 })} {asset}
          </span>
          <span className="text-xs text-muted-foreground tabular-nums">{formatUsd(valueUsd)}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "equalsString",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    accessorKey: "timestamp",
    id: "timestamp",
    header: "Timestamp",
    cell: ({ row }) => {
      const date = parseISO(row.original.timestamp);
      return (
        <div className="grid gap-0.5">
          <span className="text-sm">{format(date, "MMM dd, yyyy")}</span>
          <span className="text-xs text-muted-foreground">{format(date, "HH:mm:ss")} UTC</span>
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const tx = row.original;
      const getExplorerUrl = () => {
        if (tx.network === "Solana") return `https://solscan.io/tx/${tx.hash}`;
        if (tx.network === "Arbitrum") return `https://arbiscan.io/tx/${tx.hash}`;
        if (tx.network === "Polygon") return `https://polygonscan.com/tx/${tx.hash}`;
        if (tx.network === "Bitcoin") return `https://mempool.space/tx/${tx.hash}`;
        return `https://etherscan.io/tx/${tx.hash}`;
      };

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8" aria-label="Open transaction actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>Actions ({tx.id})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(tx.hash);
                toast.success("Transaction hash copied");
              }}
            >
              <Copy className="mr-2 size-4" />
              Copy Tx Hash
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(tx.address);
                toast.success("Counterparty address copied");
              }}
            >
              <Copy className="mr-2 size-4" />
              Copy Address
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href={getExplorerUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center">
                <ExternalLink className="mr-2 size-4" />
                View on Explorer
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                toast.success(`Exporting receipt for ${tx.id}`);
              }}
            >
              <FileText className="mr-2 size-4" />
              Download Audit Receipt
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
