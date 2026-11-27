"use client";

import * as React from "react";

import { BedDouble, Check, CheckCircle2, Clock, Crown, Eye, Sparkles, UserCheck, Wrench } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { type HotelFloor, type HotelRoom, hotelRooms as initialRooms, type RoomStatus } from "./hotel-data";

const floorOptions: ("All" | HotelFloor)[] = ["All", "Floor 1", "Floor 2", "Floor 3", "Floor 4"];
const statusOptions: ("All" | RoomStatus)[] = ["All", "Available", "Occupied", "Reserved", "Cleaning", "Maintenance"];

export function HotelRoomGrid() {
  const [rooms, setRooms] = React.useState<HotelRoom[]>(initialRooms);
  const [selectedFloor, setSelectedFloor] = React.useState<"All" | HotelFloor>("All");
  const [selectedStatus, setSelectedStatus] = React.useState<"All" | RoomStatus>("All");
  const [selectedRoom, setSelectedRoom] = React.useState<HotelRoom | null>(null);

  const filteredRooms = React.useMemo(() => {
    return rooms.filter((room) => {
      const floorMatch = selectedFloor === "All" || room.floor === selectedFloor;
      const statusMatch = selectedStatus === "All" || room.status === selectedStatus;
      return floorMatch && statusMatch;
    });
  }, [rooms, selectedFloor, selectedStatus]);

  const statusCounts = React.useMemo(() => {
    return {
      Available: rooms.filter((r) => r.status === "Available").length,
      Occupied: rooms.filter((r) => r.status === "Occupied").length,
      Reserved: rooms.filter((r) => r.status === "Reserved").length,
      Cleaning: rooms.filter((r) => r.status === "Cleaning").length,
      Maintenance: rooms.filter((r) => r.status === "Maintenance").length,
    };
  }, [rooms]);

  const handleCheckIn = (room: HotelRoom, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const guest = room.guestName ?? "Walk-in Guest";
    setRooms((prev) =>
      prev.map((r) =>
        r.id === room.id
          ? {
              ...r,
              status: "Occupied",
              guestName: guest,
              checkInDate: r.checkInDate ?? "2026-11-27",
              checkOutDate: r.checkOutDate ?? "2026-11-29",
            }
          : r,
      ),
    );
    toast.success(`Checked in ${guest} to Room ${room.roomNumber}`, {
      description: `${room.type} (${room.floor}) · $${room.nightlyRate}/night`,
    });
    setSelectedRoom(null);
  };

  const handleCheckOut = (room: HotelRoom, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setRooms((prev) =>
      prev.map((r) =>
        r.id === room.id
          ? {
              ...r,
              status: "Cleaning",
              guestName: undefined,
              checkInDate: undefined,
              checkOutDate: undefined,
              vip: false,
              notes: "Checkout completed · awaiting housekeeping turnover",
            }
          : r,
      ),
    );
    toast.success(`Room ${room.roomNumber} checked out`, {
      description: "Room queued for housekeeping turnover.",
    });
    setSelectedRoom(null);
  };

  const handleMarkClean = (room: HotelRoom, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setRooms((prev) =>
      prev.map((r) =>
        r.id === room.id
          ? {
              ...r,
              status: "Available",
              notes: undefined,
            }
          : r,
      ),
    );
    toast.success(`Room ${room.roomNumber} inspected and marked Available`);
    setSelectedRoom(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">Room & Floor Operations Grid</CardTitle>
        <CardDescription>
          Live room status across Floors 1–4 with instant check-in, check-out, and housekeeping release.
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
              {statusCounts.Occupied} Occupied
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
        {/* Floor & Status Filters */}
        <div className="flex flex-col gap-2.5 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {floorOptions.map((floor) => (
              <Button
                key={floor}
                variant={selectedFloor === floor ? "secondary" : "ghost"}
                size="sm"
                className="h-8 text-xs font-medium"
                onClick={() => setSelectedFloor(floor)}
              >
                {floor === "All" ? "All Floors" : floor}
              </Button>
            ))}
          </div>

          <Select value={selectedStatus} onValueChange={(v) => setSelectedStatus(v as "All" | RoomStatus)}>
            <SelectTrigger size="sm" className="w-40" aria-label="Filter rooms by status">
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>
                  {status === "All" ? "All Statuses" : status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <BedDouble className="size-8 text-muted-foreground/60 mb-2" />
            <p className="text-sm font-medium">No rooms match the selected floor and status.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setSelectedFloor("All");
                setSelectedStatus("All");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {filteredRooms.map((room) => {
              const isAvailable = room.status === "Available";
              const isOccupied = room.status === "Occupied";
              const isReserved = room.status === "Reserved";
              const isCleaning = room.status === "Cleaning";
              const isMaintenance = room.status === "Maintenance";

              return (
                <div
                  key={room.id}
                  className={`group relative flex flex-col justify-between rounded-lg border p-3 text-left transition-all hover:shadow-xs ${
                    isOccupied
                      ? "border-sky-500/30 bg-sky-500/5 dark:bg-sky-500/10"
                      : isReserved
                        ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                        : isCleaning
                          ? "border-orange-500/30 bg-orange-500/5 dark:bg-orange-500/10"
                          : isMaintenance
                            ? "border-rose-500/30 bg-rose-500/5 dark:bg-rose-500/10"
                            : "border-border/60 bg-card hover:border-emerald-500/40"
                  }`}
                >
                  {/* Room Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex size-8 items-center justify-center rounded-md border bg-muted/60 font-mono text-xs font-semibold">
                        {room.roomNumber}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground leading-tight">{room.type}</p>
                        <span className="text-[11px] text-muted-foreground tabular-nums">
                          ${room.nightlyRate}/night
                        </span>
                      </div>
                    </div>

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
                        Occupied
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
                    {isMaintenance && (
                      <Badge
                        variant="outline"
                        className="border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] px-1.5 py-0"
                      >
                        Maint.
                      </Badge>
                    )}
                  </div>

                  {/* Room Body */}
                  <div className="my-3 min-h-[42px] text-xs">
                    {(isOccupied || isReserved) && room.guestName ? (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1 font-medium text-foreground">
                          <span className="truncate">{room.guestName}</span>
                          {room.vip && <Crown className="size-3 shrink-0 text-amber-500" />}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-muted-foreground tabular-nums">
                          <Clock className="size-3 shrink-0" />
                          <span>
                            {room.checkInDate} → {room.checkOutDate}
                          </span>
                        </div>
                      </div>
                    ) : isCleaning ? (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Sparkles className="size-3.5 shrink-0 text-orange-500" />
                        <span className="line-clamp-2">{room.notes ?? "Turnover cleaning in progress"}</span>
                      </div>
                    ) : isMaintenance ? (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Wrench className="size-3.5 shrink-0 text-rose-500" />
                        <span className="line-clamp-2">{room.notes ?? "Engineering hold"}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <BedDouble className="size-3.5 shrink-0 text-emerald-500" />
                        <span>Ready for immediate check-in</span>
                      </div>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="flex items-center gap-1.5 pt-2 border-t border-border/40">
                    {(isAvailable || isReserved) && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={(e) => handleCheckIn(room, e)}
                      >
                        <UserCheck className="size-3 mr-1 text-emerald-500" />
                        Check-In
                      </Button>
                    )}
                    {isOccupied && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={(e) => handleCheckOut(room, e)}
                      >
                        <CheckCircle2 className="size-3 mr-1 text-sky-500" />
                        Check-Out
                      </Button>
                    )}
                    {(isCleaning || isMaintenance) && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={(e) => handleMarkClean(room, e)}
                      >
                        <Check className="size-3 mr-1 text-orange-500" />
                        Mark Clean
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRoom(room);
                      }}
                      aria-label={`View Room ${room.roomNumber} details`}
                    >
                      <Eye className="size-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>

      {/* Room Details Dialog */}
      <Dialog open={!!selectedRoom} onOpenChange={(open) => !open && setSelectedRoom(null)}>
        {selectedRoom && (
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <span>Room {selectedRoom.roomNumber}</span>
                <Badge variant="outline">{selectedRoom.floor}</Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedRoom.type} · ${selectedRoom.nightlyRate}/night
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-lg border p-3 bg-muted/20">
                <div>
                  <span className="text-xs text-muted-foreground">Status</span>
                  <p className="font-medium">{selectedRoom.status}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Nightly Rate</span>
                  <p className="font-medium tabular-nums">${selectedRoom.nightlyRate}.00</p>
                </div>
                {selectedRoom.guestName && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Guest</span>
                    <p className="font-medium flex items-center gap-1.5">
                      {selectedRoom.guestName}
                      {selectedRoom.vip && <Crown className="size-3.5 text-amber-500" />}
                    </p>
                  </div>
                )}
                {selectedRoom.checkInDate && (
                  <div>
                    <span className="text-xs text-muted-foreground">Check-In</span>
                    <p className="font-medium tabular-nums">{selectedRoom.checkInDate}</p>
                  </div>
                )}
                {selectedRoom.checkOutDate && (
                  <div>
                    <span className="text-xs text-muted-foreground">Check-Out</span>
                    <p className="font-medium tabular-nums">{selectedRoom.checkOutDate}</p>
                  </div>
                )}
                {selectedRoom.notes && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Front Desk Notes</span>
                    <p className="text-xs text-foreground mt-0.5">{selectedRoom.notes}</p>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              {(selectedRoom.status === "Available" || selectedRoom.status === "Reserved") && (
                <Button onClick={() => handleCheckIn(selectedRoom)} className="w-full sm:w-auto">
                  <UserCheck className="size-4 mr-1.5" />
                  Check-In Guest
                </Button>
              )}
              {selectedRoom.status === "Occupied" && (
                <Button onClick={() => handleCheckOut(selectedRoom)} className="w-full sm:w-auto">
                  <CheckCircle2 className="size-4 mr-1.5" />
                  Check-Out & Queue Cleaning
                </Button>
              )}
              {(selectedRoom.status === "Cleaning" || selectedRoom.status === "Maintenance") && (
                <Button onClick={() => handleMarkClean(selectedRoom)} className="w-full sm:w-auto">
                  <Check className="size-4 mr-1.5" />
                  Mark Clean & Available
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </Card>
  );
}
