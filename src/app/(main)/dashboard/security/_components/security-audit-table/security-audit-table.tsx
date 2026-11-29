"use client";

import * as React from "react";

import {
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type PaginationState,
  type SortingState,
  useTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleDot,
  Download,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { dataTableFeatures } from "@/lib/data-table-features";

import { securityAuditColumns } from "./columns";
import rawAuditData from "./data.json";
import { auditSeverityOptions, auditStatusOptions, securityAuditsSchema } from "./schema";

const auditData = securityAuditsSchema.parse(rawAuditData);

const severityFilterOptions = [
  { value: "all", label: "All Severities" },
  ...auditSeverityOptions.map((sev) => ({
    value: sev,
    label: sev.charAt(0).toUpperCase() + sev.slice(1),
  })),
] as const;

const statusFilterOptions = [
  { value: "all", label: "All Statuses" },
  ...auditStatusOptions.map((status) => ({
    value: status,
    label: status.charAt(0).toUpperCase() + status.slice(1),
  })),
] as const;

const sortOptions = [
  { value: "time-desc", label: "Time (Newest first)" },
  { value: "time-asc", label: "Time (Oldest first)" },
  { value: "event-asc", label: "Event Name (A–Z)" },
  { value: "severity-asc", label: "Severity (A–Z)" },
] as const;

const sortOptionState = {
  "time-desc": [{ id: "timestamp", desc: true }],
  "time-asc": [{ id: "timestamp", desc: false }],
  "event-asc": [{ id: "eventName", desc: false }],
  "severity-asc": [{ id: "severity", desc: false }],
} satisfies Record<(typeof sortOptions)[number]["value"], SortingState>;

export function SecurityAuditTable() {
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = React.useState<SortingState>([{ id: "timestamp", desc: true }]);
  const [columnVisibility, setColumnVisibility] = React.useState<ColumnVisibilityState>({
    search: false,
  });
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const table = useTable({
    features: dataTableFeatures,
    data: auditData,
    columns: securityAuditColumns,
    state: {
      rowSelection,
      columnFilters,
      sorting,
      columnVisibility,
      pagination,
    },
    getRowId: (row) => row.id,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
  });

  const searchQuery = (table.getColumn("search")?.getFilterValue() as string | undefined) ?? "";
  const severityFilter = (table.getColumn("severity")?.getFilterValue() as string | undefined) ?? "all";
  const statusFilter = (table.getColumn("status")?.getFilterValue() as string | undefined) ?? "all";

  const sortValue = React.useMemo(() => {
    const currentSort = sorting[0];
    if (!currentSort) return "time-desc";
    if (currentSort.id === "timestamp" && currentSort.desc) return "time-desc";
    if (currentSort.id === "timestamp" && !currentSort.desc) return "time-asc";
    if (currentSort.id === "eventName" && !currentSort.desc) return "event-asc";
    if (currentSort.id === "severity" && !currentSort.desc) return "severity-asc";
    return "time-desc";
  }, [sorting]);

  const handleExportCsv = () => {
    const rows = table.getFilteredRowModel().rows.map((r) => r.original);
    const headers = [
      "Audit ID",
      "Event Name",
      "Actor / IP",
      "Target Resource",
      "Framework",
      "Severity",
      "Status",
      "Timestamp",
      "Details",
    ];
    const csvContent = [
      headers.join(","),
      ...rows.map((r) =>
        [
          r.id,
          `"${r.eventName}"`,
          `"${r.actorOrIp}"`,
          `"${r.targetResource}"`,
          `"${r.framework}"`,
          r.severity,
          r.status,
          r.timestamp,
          `"${(r.details ?? "").replace(/"/g, '""')}"`,
        ].join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `security_audit_log_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`Exported ${rows.length} security audit events to CSV`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">Immutable Security &amp; Audit Ledger</CardTitle>
        <CardDescription>
          Real-time WAF blocks, IAM policy audits, key rotations, and compliance verification events.
        </CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={handleExportCsv}>
            <Download data-icon="inline-start" />
            Export CSV
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full lg:w-80">
                <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                <Input
                  className="h-7 rounded-[min(var(--radius-md),12px)] pl-8"
                  placeholder="Search event, IP, framework..."
                  value={searchQuery}
                  onChange={(event) => {
                    table.getColumn("search")?.setFilterValue(event.target.value || undefined);
                    table.setPageIndex(0);
                  }}
                />
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ShieldAlert />
                    Severity
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-44" align="start">
                  <DropdownMenuRadioGroup
                    value={severityFilter}
                    onValueChange={(value) => {
                      table.getColumn("severity")?.setFilterValue(value === "all" ? undefined : value);
                      table.setPageIndex(0);
                    }}
                  >
                    {severityFilterOptions.map((opt) => (
                      <DropdownMenuRadioItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <CircleDot />
                    Status
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-44" align="start">
                  <DropdownMenuRadioGroup
                    value={statusFilter}
                    onValueChange={(value) => {
                      table.getColumn("status")?.setFilterValue(value === "all" ? undefined : value);
                      table.setPageIndex(0);
                    }}
                  >
                    {statusFilterOptions.map((opt) => (
                      <DropdownMenuRadioItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {(searchQuery !== "" || severityFilter !== "all" || statusFilter !== "all") && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    table.getColumn("search")?.setFilterValue(undefined);
                    table.getColumn("severity")?.setFilterValue(undefined);
                    table.getColumn("status")?.setFilterValue(undefined);
                    table.setPageIndex(0);
                  }}
                  className="h-7 text-xs"
                >
                  Reset filters
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <SlidersHorizontal />
                    Columns
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  {table
                    .getAllColumns()
                    .filter((column) => typeof column.accessorFn !== "undefined" && column.getCanHide())
                    .map((column) => (
                      <DropdownMenuCheckboxItem
                        key={column.id}
                        className="capitalize"
                        checked={column.getIsVisible()}
                        onCheckedChange={(value) => column.toggleVisibility(!!value)}
                      >
                        {column.id}
                      </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ArrowUpDown />
                    Sort
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuRadioGroup
                    value={sortValue}
                    onValueChange={(value) => {
                      table.setSorting(
                        sortOptionState[value as keyof typeof sortOptionState] ?? sortOptionState["time-desc"],
                      );
                      table.setPageIndex(0);
                    }}
                  >
                    {sortOptions.map((option) => (
                      <DropdownMenuRadioItem key={option.value} value={option.value}>
                        {option.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="bg-card overflow-hidden rounded-lg border">
            <Table>
              <TableHeader className="bg-muted/15">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id} colSpan={header.colSpan} className="h-11 p-3 font-medium">
                        {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id} data-state={table.state.rowSelection[row.id] && "selected"}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="p-3 align-middle">
                          <table.FlexRender cell={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={table.getVisibleLeafColumns().length} className="h-24 text-center">
                      No security audit events found matching your criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between px-1">
            <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
              {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} event(s)
              selected.
            </div>

            <div className="flex w-full items-center gap-8 lg:w-fit">
              <div className="hidden items-center gap-2 lg:flex">
                <Label htmlFor="security-audit-rows-per-page" className="text-sm font-medium">
                  Rows per page
                </Label>
                <Select
                  value={`${table.state.pagination.pageSize}`}
                  onValueChange={(value) => {
                    table.setPageSize(Number(value));
                  }}
                >
                  <SelectTrigger size="sm" className="w-18" id="security-audit-rows-per-page">
                    <SelectValue placeholder={table.state.pagination.pageSize} />
                  </SelectTrigger>
                  <SelectContent side="top">
                    <SelectGroup>
                      {[5, 10, 20, 30].map((pageSize) => (
                        <SelectItem key={pageSize} value={`${pageSize}`}>
                          {pageSize}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex w-fit items-center justify-center text-sm font-medium">
                Page {table.state.pagination.pageIndex + 1} of {Math.max(1, table.getPageCount())}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="hidden size-8 lg:flex"
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}
                  aria-label="Go to first page"
                >
                  <ChevronsLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label="Go to previous page"
                >
                  <ChevronLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label="Go to next page"
                >
                  <ChevronRight />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="hidden size-8 lg:flex"
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                  aria-label="Go to last page"
                >
                  <ChevronsRight />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
