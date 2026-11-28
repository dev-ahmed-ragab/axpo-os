"use client";

import * as React from "react";

import { Activity, BedDouble, Check, CheckCircle2, Eye, Sparkles, Stethoscope, UserPlus } from "lucide-react";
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

import {
  type BedStatus,
  type HealthcareDepartment,
  type HospitalBed,
  hospitalBeds as initialBeds,
} from "./healthcare-data";

const departmentOptions: ("All" | HealthcareDepartment)[] = [
  "All",
  "Emergency (ER)",
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
];

const statusOptions: ("All" | BedStatus)[] = ["All", "Available", "Occupied", "Critical", "Sanitizing", "Reserved"];

export function HealthcareWardGrid() {
  const [beds, setBeds] = React.useState<HospitalBed[]>(initialBeds);
  const [selectedDepartment, setSelectedDepartment] = React.useState<"All" | HealthcareDepartment>("All");
  const [selectedStatus, setSelectedStatus] = React.useState<"All" | BedStatus>("All");
  const [selectedBed, setSelectedBed] = React.useState<HospitalBed | null>(null);

  const filteredBeds = React.useMemo(() => {
    return beds.filter((bed) => {
      const deptMatch = selectedDepartment === "All" || bed.department === selectedDepartment;
      const statusMatch = selectedStatus === "All" || bed.status === selectedStatus;
      return deptMatch && statusMatch;
    });
  }, [beds, selectedDepartment, selectedStatus]);

  const statusCounts = React.useMemo(() => {
    return {
      Available: beds.filter((b) => b.status === "Available").length,
      Occupied: beds.filter((b) => b.status === "Occupied").length,
      Critical: beds.filter((b) => b.status === "Critical").length,
      Sanitizing: beds.filter((b) => b.status === "Sanitizing").length,
      Reserved: beds.filter((b) => b.status === "Reserved").length,
    };
  }, [beds]);

  const handleAdmitPatient = (bed: HospitalBed) => {
    const patient = bed.patientId ?? `PT-${Math.floor(8860 + Math.random() * 35)} (New)`;
    setBeds((prev) =>
      prev.map((b) =>
        b.id === bed.id
          ? {
              ...b,
              status: "Occupied",
              patientId: patient,
              attendingPhysician: b.attendingPhysician ?? "Dr. Elena Vance",
              vitalsSummary: b.vitalsSummary ?? "HR 76 · BP 120/78 · SpO₂ 99%",
              admittedAt: "Just now",
            }
          : b,
      ),
    );
    toast.success(`Admitted ${patient} to Bed ${bed.bedNumber}`, {
      description: `${bed.department} (${bed.ward}) · Telemetry active.`,
    });
    setSelectedBed(null);
  };

  const handleDischarge = (bed: HospitalBed) => {
    setBeds((prev) =>
      prev.map((b) =>
        b.id === bed.id
          ? {
              ...b,
              status: "Sanitizing",
              patientId: undefined,
              attendingPhysician: undefined,
              vitalsSummary: undefined,
              admittedAt: undefined,
              notes: "Patient discharged · terminal sanitization queued",
            }
          : b,
      ),
    );
    toast.success(`Discharged patient from Bed ${bed.bedNumber}`, {
      description: "Bed queued for UV-C sanitization.",
    });
    setSelectedBed(null);
  };

  const handleMarkSanitized = (bed: HospitalBed) => {
    setBeds((prev) =>
      prev.map((b) =>
        b.id === bed.id
          ? {
              ...b,
              status: "Available",
              notes: undefined,
            }
          : b,
      ),
    );
    toast.success(`Bed ${bed.bedNumber} sanitized and cleared for admission`);
    setSelectedBed(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">Hospital Ward &amp; Bed Capacity Grid</CardTitle>
        <CardDescription>
          Live bed allocation across Wards A–D with admission, discharge, and sanitization workflows.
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
              <span className="size-2 rounded-full bg-rose-500" />
              {statusCounts.Critical} Critical
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-orange-500" />
              {statusCounts.Sanitizing} Sanitizing
            </span>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        {/* Department & Status Filters */}
        <div className="flex flex-col gap-2.5 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {departmentOptions.map((dept) => (
              <Button
                key={dept}
                variant={selectedDepartment === dept ? "secondary" : "ghost"}
                size="sm"
                className="h-8 text-xs font-medium"
                onClick={() => setSelectedDepartment(dept)}
              >
                {dept === "All" ? "All Departments" : dept}
              </Button>
            ))}
          </div>

          <Select value={selectedStatus} onValueChange={(v) => setSelectedStatus(v as "All" | BedStatus)}>
            <SelectTrigger size="sm" className="w-40" aria-label="Filter beds by status">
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

        {/* Beds Grid */}
        {filteredBeds.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <BedDouble className="size-8 text-muted-foreground/60 mb-2" />
            <p className="text-sm font-medium">No beds match the selected department and status.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setSelectedDepartment("All");
                setSelectedStatus("All");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {filteredBeds.map((bed) => {
              const isAvailable = bed.status === "Available";
              const isOccupied = bed.status === "Occupied";
              const isCritical = bed.status === "Critical";
              const isSanitizing = bed.status === "Sanitizing";
              const isReserved = bed.status === "Reserved";

              return (
                <div
                  key={bed.id}
                  className={`group relative flex flex-col justify-between rounded-lg border p-3 text-left transition-all hover:shadow-xs ${
                    isCritical
                      ? "border-rose-500/40 bg-rose-500/5 dark:bg-rose-500/10"
                      : isOccupied
                        ? "border-sky-500/30 bg-sky-500/5 dark:bg-sky-500/10"
                        : isReserved
                          ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                          : isSanitizing
                            ? "border-orange-500/30 bg-orange-500/5 dark:bg-orange-500/10"
                            : "border-border/60 bg-card hover:border-emerald-500/40"
                  }`}
                >
                  {/* Bed Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex size-8 items-center justify-center rounded-md border bg-muted/60 font-mono text-xs font-semibold">
                        {bed.bedNumber}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground leading-tight">{bed.department}</p>
                        <span className="text-[11px] text-muted-foreground">{bed.ward}</span>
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
                    {isCritical && (
                      <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                        Critical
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
                    {isSanitizing && (
                      <Badge
                        variant="outline"
                        className="border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[10px] px-1.5 py-0"
                      >
                        Sanitizing
                      </Badge>
                    )}
                  </div>

                  {/* Bed Body */}
                  <div className="my-3 min-h-[44px] text-xs">
                    {(isOccupied || isCritical || isReserved) && bed.patientId ? (
                      <div className="space-y-0.5">
                        <p className="font-medium text-foreground truncate">{bed.patientId}</p>
                        <div className="flex items-center gap-1 text-[11px] text-muted-foreground truncate">
                          <Stethoscope className="size-3 shrink-0" />
                          <span className="truncate">{bed.attendingPhysician}</span>
                        </div>
                        {bed.vitalsSummary && (
                          <div className="flex items-center gap-1 text-[11px] text-muted-foreground tabular-nums truncate">
                            <Activity className="size-3 shrink-0" />
                            <span className="truncate">{bed.vitalsSummary}</span>
                          </div>
                        )}
                      </div>
                    ) : isSanitizing ? (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Sparkles className="size-3.5 shrink-0 text-orange-500" />
                        <span className="line-clamp-2">{bed.notes ?? "Terminal sanitization in progress"}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <BedDouble className="size-3.5 shrink-0 text-emerald-500" />
                        <span>Ready for immediate admission</span>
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
                        onClick={() => handleAdmitPatient(bed)}
                      >
                        <UserPlus className="size-3 mr-1 text-emerald-500" />
                        Admit Patient
                      </Button>
                    )}
                    {(isOccupied || isCritical) && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={() => handleDischarge(bed)}
                      >
                        <CheckCircle2 className="size-3 mr-1 text-sky-500" />
                        Discharge
                      </Button>
                    )}
                    {isSanitizing && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={() => handleMarkSanitized(bed)}
                      >
                        <Check className="size-3 mr-1 text-orange-500" />
                        Mark Sanitized
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0"
                      onClick={() => setSelectedBed(bed)}
                      aria-label={`View Bed ${bed.bedNumber} details`}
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

      {/* Bed Details Dialog */}
      <Dialog open={!!selectedBed} onOpenChange={(open) => !open && setSelectedBed(null)}>
        {selectedBed && (
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <span>Bed {selectedBed.bedNumber}</span>
                <Badge variant="outline">{selectedBed.ward}</Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedBed.department} · Status: {selectedBed.status}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-lg border p-3 bg-muted/20">
                <div>
                  <span className="text-xs text-muted-foreground">Department</span>
                  <p className="font-medium">{selectedBed.department}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Status</span>
                  <p className="font-medium">{selectedBed.status}</p>
                </div>
                {selectedBed.patientId && (
                  <div>
                    <span className="text-xs text-muted-foreground">Patient ID</span>
                    <p className="font-medium">{selectedBed.patientId}</p>
                  </div>
                )}
                {selectedBed.attendingPhysician && (
                  <div>
                    <span className="text-xs text-muted-foreground">Attending Physician</span>
                    <p className="font-medium">{selectedBed.attendingPhysician}</p>
                  </div>
                )}
                {selectedBed.vitalsSummary && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Latest Vitals</span>
                    <p className="font-medium tabular-nums">{selectedBed.vitalsSummary}</p>
                  </div>
                )}
                {selectedBed.notes && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Clinical Notes</span>
                    <p className="text-xs text-foreground mt-0.5">{selectedBed.notes}</p>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              {(selectedBed.status === "Available" || selectedBed.status === "Reserved") && (
                <Button onClick={() => handleAdmitPatient(selectedBed)} className="w-full sm:w-auto">
                  <UserPlus className="size-4 mr-1.5" />
                  Admit Patient
                </Button>
              )}
              {(selectedBed.status === "Occupied" || selectedBed.status === "Critical") && (
                <Button onClick={() => handleDischarge(selectedBed)} className="w-full sm:w-auto">
                  <CheckCircle2 className="size-4 mr-1.5" />
                  Discharge &amp; Queue Sanitization
                </Button>
              )}
              {selectedBed.status === "Sanitizing" && (
                <Button onClick={() => handleMarkSanitized(selectedBed)} className="w-full sm:w-auto">
                  <Check className="size-4 mr-1.5" />
                  Mark Sanitized &amp; Available
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </Card>
  );
}
