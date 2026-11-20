"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import { CircleDot, Ellipsis, Mail, ShieldAlert, UserCheck, UserRound } from "lucide-react";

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
import { Progress } from "@/components/ui/progress";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { EmployeeRow } from "./schema";

export const employeesColumns: ColumnDef<DataTableFeatures, EmployeeRow>[] = [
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
              aria-label="Select all employees on this page"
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
              aria-label={`Select ${row.original.name}`}
            />
          )}
        </Subscribe>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Employee",
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <span className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-md border">
          <UserRound className="text-muted-foreground size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="grid min-w-0 gap-0.5">
            <span className="truncate text-sm leading-none font-medium">{row.original.name}</span>
            <span className="text-muted-foreground truncate text-xs leading-none">#{row.original.id}</span>
          </div>
        </div>
      </div>
    ),
    enableHiding: false,
  },
  {
    id: "search",
    accessorFn: (row) => `${row.id} ${row.name} ${row.email} ${row.role} ${row.department}`,
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    accessorKey: "department",
    header: "Department",
    filterFn: "equalsString",
    cell: ({ row }) => <span className="text-sm font-medium">{row.original.department}</span>,
  },
  {
    accessorKey: "role",
    header: "Role & Level",
    cell: ({ row }) => (
      <div className="grid gap-0.5">
        <span className="text-sm leading-none">{row.original.role}</span>
        <span className="text-muted-foreground text-xs leading-none">{row.original.employmentType}</span>
      </div>
    ),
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
              status === "Active"
                ? "text-emerald-500 fill-emerald-500"
                : status === "Remote"
                  ? "text-sky-500 fill-sky-500"
                  : status === "On Leave"
                    ? "text-amber-500 fill-amber-500"
                    : "text-purple-500 fill-purple-500"
            }`}
          />
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "performanceScore",
    header: "Performance",
    cell: ({ row }) => {
      const score = row.original.performanceScore;
      return (
        <div className="flex w-24 items-center gap-2">
          <Progress value={score} className="h-1.5 flex-1" />
          <span className="font-mono text-xs text-muted-foreground">{score}%</span>
        </div>
      );
    },
  },
  {
    accessorKey: "salary",
    header: "Comp / Yr",
    cell: ({ row }) => <span className="font-mono text-sm tabular-nums">{row.original.salary}</span>,
  },
  {
    accessorKey: "joinDate",
    id: "joined",
    header: "Joined",
    cell: ({ row }) => <span className="text-sm text-muted-foreground">{row.original.joinDate}</span>,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const employee = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="size-8" aria-label="Open row actions">
              <Ellipsis className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Actions ({employee.id})</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <UserCheck className="mr-2 size-4" />
              View Employee Dossier
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail className="mr-2 size-4" />
              Send Direct Message
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <ShieldAlert className="mr-2 size-4" />
              Manage Security Clearance
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
    enableHiding: false,
  },
];
