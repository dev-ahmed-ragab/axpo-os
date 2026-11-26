"use client";

import * as React from "react";

import { Armchair, Check, CheckCircle2, Clock, Layers, Sparkles, UserCheck, Users, Utensils, X } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  restaurantTables as initialTables,
  type RestaurantTable,
  type TableStatus,
  type TableZone,
} from "./restaurant-data";

export function RestaurantFloorPlan() {
  const [tables, setTables] = React.useState<RestaurantTable[]>(initialTables);
  const [selectedZone, setSelectedZone] = React.useState<"All" | TableZone>("All");
  const [selectedTable, setSelectedTable] = React.useState<RestaurantTable | null>(null);

  const filteredTables = React.useMemo(() => {
    if (selectedZone === "All") return tables;
    return tables.filter((t) => t.zone === selectedZone);
  }, [tables, selectedZone]);

  const zoneCounts = React.useMemo(() => {
    return {
      All: tables.length,
      "Main Dining": tables.filter((t) => t.zone === "Main Dining").length,
      "Patio & Garden": tables.filter((t) => t.zone === "Patio & Garden").length,
      "Lounge & Bar": tables.filter((t) => t.zone === "Lounge & Bar").length,
    };
  }, [tables]);

  const statusCounts = React.useMemo(() => {
    return {
      Available: tables.filter((t) => t.status === "Available").length,
      Occupied: tables.filter((t) => t.status === "Occupied").length,
      Reserved: tables.filter((t) => t.status === "Reserved").length,
      Cleaning: tables.filter((t) => t.status === "Cleaning").length,
    };
  }, [tables]);

  const handleSeatWalkIn = (tableId: string, tableNumber: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status: "Occupied",
              guestCount: t.capacity,
              seatedTime: "Just now",
              serverName: "Marco D.",
              currentOrderTotal: 0,
            }
          : t,
      ),
    );
    toast.success(`Walk-in party seated at Table ${tableNumber}`, {
      description: `Assigned server Marco D. Capacity: ${tables.find((t) => t.id === tableId)?.capacity} seats.`,
    });
    setSelectedTable(null);
  };

  const handleMarkCleaned = (tableId: string, tableNumber: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status: "Available",
              currentOrderTotal: undefined,
              seatedTime: undefined,
              guestCount: undefined,
              serverName: undefined,
              reservationName: undefined,
              reservationTime: undefined,
            }
          : t,
      ),
    );
    toast.success(`Table ${tableNumber} sanitized and marked Available`);
    setSelectedTable(null);
  };

  const handleSettleTable = (tableId: string, tableNumber: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status: "Cleaning",
              currentOrderTotal: undefined,
            }
          : t,
      ),
    );
    toast.success(`Payment settled for Table ${tableNumber}. Table marked for bussing/cleaning.`);
    setSelectedTable(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">Interactive Floor Plan & Table Management</CardTitle>
        <CardDescription>
          Real-time table occupancy, seating zones, guest assignments, and busser sanitization queues.
        </CardDescription>
        <CardAction>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-emerald-500" />
              {statusCounts.Available} Available
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-sky-500" />
              {statusCounts.Occupied} Seated
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-amber-500" />
              {statusCounts.Reserved} Reserved
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-orange-500" />
              {statusCounts.Cleaning} Cleaning
            </span>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        {/* Zone Selector Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 border-b pb-3">
          {(["All", "Main Dining", "Patio & Garden", "Lounge & Bar"] as const).map((zone) => (
            <Button
              key={zone}
              variant={selectedZone === zone ? "secondary" : "ghost"}
              size="sm"
              className="h-8 text-xs font-medium"
              onClick={() => setSelectedZone(zone)}
            >
              {zone === "All" ? "All Zones" : zone}
              <Badge variant="outline" className="ml-1.5 px-1 py-0 text-[10px]">
                {zoneCounts[zone]}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Tables Visual Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filteredTables.map((table) => {
            const isOccupied = table.status === "Occupied";
            const isReserved = table.status === "Reserved";
            const isCleaning = table.status === "Cleaning";
            const isAvailable = table.status === "Available";

            return (
              <div
                key={table.id}
                className={`group relative flex flex-col justify-between rounded-lg border p-3 text-left transition-all hover:shadow-xs ${
                  isOccupied
                    ? "border-sky-500/30 bg-sky-500/5 dark:bg-sky-500/10"
                    : isReserved
                      ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                      : isCleaning
                        ? "border-orange-500/30 bg-orange-500/5 dark:bg-orange-500/10"
                        : "border-border/60 bg-card hover:border-emerald-500/40"
                }`}
              >
                {/* Table Header: Number & Capacity */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-md border bg-muted/60 font-mono text-xs font-semibold">
                      T{table.number.toString().padStart(2, "0")}
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="size-3" />
                        <span>{table.capacity} seats</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground/75 leading-none">{table.zone}</span>
                    </div>
                  </div>

                  {/* Status Pill */}
                  {isAvailable && (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] px-1.5 py-0"
                    >
                      Available
                    </Badge>
                  )}
                  {isOccupied && (
                    <Badge
                      variant="outline"
                      className="border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-[10px] px-1.5 py-0"
                    >
                      Seated
                    </Badge>
                  )}
                  {isReserved && (
                    <Badge
                      variant="outline"
                      className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] px-1.5 py-0"
                    >
                      Reserved
                    </Badge>
                  )}
                  {isCleaning && (
                    <Badge
                      variant="outline"
                      className="border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[10px] px-1.5 py-0"
                    >
                      Cleaning
                    </Badge>
                  )}
                </div>

                {/* Table Body: Status Specific Info */}
                <div className="my-3 min-h-[44px] text-xs">
                  {isOccupied && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between font-medium">
                        <span className="text-muted-foreground">Bill:</span>
                        <span className="font-semibold text-foreground">
                          ${(table.currentOrderTotal ?? 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-muted-foreground text-[11px]">
                        <span>Time: {table.seatedTime}</span>
                        <span>Server: {table.serverName}</span>
                      </div>
                    </div>
                  )}

                  {isReserved && (
                    <div className="space-y-0.5">
                      <p className="font-medium text-foreground truncate" title={table.reservationName}>
                        {table.reservationName}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock className="size-3" />
                        <span>Booked for {table.reservationTime}</span>
                      </div>
                    </div>
                  )}

                  {isCleaning && (
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Sparkles className="size-3.5 text-orange-500" />
                      <span>Sanitization & wipe down pending</span>
                    </div>
                  )}

                  {isAvailable && (
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Armchair className="size-3.5 text-emerald-500" />
                      <span>Ready for walk-in or reservation</span>
                    </div>
                  )}
                </div>

                {/* Table Quick Action Button */}
                <div className="pt-2 border-t border-border/40">
                  {isAvailable && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full h-7 text-xs font-normal"
                      onClick={(e) => handleSeatWalkIn(table.id, table.number, e)}
                    >
                      <UserCheck className="size-3 mr-1 text-emerald-500" />
                      Seat Walk-In
                    </Button>
                  )}
                  {isOccupied && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full h-7 text-xs font-normal"
                      onClick={(e) => handleSettleTable(table.id, table.number, e)}
                    >
                      <CheckCircle2 className="size-3 mr-1 text-sky-500" />
                      Settle & Clear
                    </Button>
                  )}
                  {isReserved && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full h-7 text-xs font-normal"
                      onClick={(e) => handleSeatWalkIn(table.id, table.number, e)}
                    >
                      <UserCheck className="size-3 mr-1 text-amber-500" />
                      Seat Reserved Guest
                    </Button>
                  )}
                  {isCleaning && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full h-7 text-xs font-normal"
                      onClick={(e) => handleMarkCleaned(table.id, table.number, e)}
                    >
                      <Check className="size-3 mr-1 text-orange-500" />
                      Mark Ready
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>

      {/* Table Detail Dialog */}
      <Dialog open={!!selectedTable} onOpenChange={(open) => !open && setSelectedTable(null)}>
        {selectedTable && (
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <span>Table {selectedTable.number} Details</span>
                <Badge variant="outline">{selectedTable.zone}</Badge>
              </DialogTitle>
              <DialogDescription>Live occupancy overview, server status, and service actions.</DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2 text-sm">
              <div className="grid grid-cols-2 gap-2 rounded-lg border p-3 bg-muted/20">
                <div>
                  <span className="text-xs text-muted-foreground">Capacity:</span>
                  <p className="font-medium">{selectedTable.capacity} Seats</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Current Status:</span>
                  <p className="font-medium">{selectedTable.status}</p>
                </div>
                {selectedTable.serverName && (
                  <div>
                    <span className="text-xs text-muted-foreground">Assigned Server:</span>
                    <p className="font-medium">{selectedTable.serverName}</p>
                  </div>
                )}
                {selectedTable.seatedTime && (
                  <div>
                    <span className="text-xs text-muted-foreground">Duration Seated:</span>
                    <p className="font-medium">{selectedTable.seatedTime}</p>
                  </div>
                )}
                {typeof selectedTable.currentOrderTotal === "number" && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Current Order Balance:</span>
                    <p className="text-lg font-bold">${selectedTable.currentOrderTotal.toFixed(2)}</p>
                  </div>
                )}
                {selectedTable.reservationName && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Reserved For:</span>
                    <p className="font-medium">
                      {selectedTable.reservationName} ({selectedTable.reservationTime})
                    </p>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              {selectedTable.status === "Available" && (
                <Button
                  onClick={() => handleSeatWalkIn(selectedTable.id, selectedTable.number)}
                  className="w-full sm:w-auto"
                >
                  <UserCheck className="size-4 mr-1.5" />
                  Seat Walk-in Party
                </Button>
              )}
              {selectedTable.status === "Occupied" && (
                <Button
                  onClick={() => handleSettleTable(selectedTable.id, selectedTable.number)}
                  className="w-full sm:w-auto"
                >
                  <CheckCircle2 className="size-4 mr-1.5" />
                  Settle Bill & Mark Cleaning
                </Button>
              )}
              {selectedTable.status === "Cleaning" && (
                <Button
                  onClick={() => handleMarkCleaned(selectedTable.id, selectedTable.number)}
                  className="w-full sm:w-auto"
                >
                  <Check className="size-4 mr-1.5" />
                  Sanitized & Ready
                </Button>
              )}
              {selectedTable.status === "Reserved" && (
                <Button
                  onClick={() => handleSeatWalkIn(selectedTable.id, selectedTable.number)}
                  className="w-full sm:w-auto"
                >
                  <UserCheck className="size-4 mr-1.5" />
                  Seat Reservation
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </Card>
  );
}
