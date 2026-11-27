"use client";

import * as React from "react";

import { CheckCircle2, Clock, RefreshCw, Sparkles, User } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { type HousekeepingTask, initialHousekeepingTasks } from "./hotel-data";

export function HotelHousekeeping() {
  const [tasks, setTasks] = React.useState<HousekeepingTask[]>(initialHousekeepingTasks);

  const handleCompleteTurnover = (task: HousekeepingTask) => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
    toast.success(`Turnover completed for Room ${task.roomNumber}`, {
      description: `${task.taskType} signed off by ${task.assignee}. Room ready for front desk.`,
    });
  };

  const handleResetQueue = () => {
    setTasks(initialHousekeepingTasks);
    toast.success("Housekeeping & maintenance queue refreshed");
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="leading-none">Housekeeping & Maintenance Queue</CardTitle>
        <CardDescription>Rooms awaiting turnover, deep clean, or engineering inspection.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" onClick={handleResetQueue} aria-label="Refresh housekeeping queue">
            <RefreshCw />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <Sparkles className="size-10 text-muted-foreground/60 mb-2" />
            <h3 className="text-sm font-semibold">All Rooms Turned Over</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              Every housekeeping and maintenance ticket has been cleared for the current shift.
            </p>
            <Button variant="outline" size="sm" onClick={handleResetQueue} className="mt-4">
              Reload Shift Queue
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => {
              const isUrgent = task.priority === "Urgent";
              const isHigh = task.priority === "High";

              return (
                <div
                  key={task.id}
                  className={`flex flex-col gap-2.5 rounded-lg border p-3 transition-all ${
                    isUrgent
                      ? "border-rose-500/40 bg-rose-500/5 dark:bg-rose-500/10"
                      : isHigh
                        ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                        : "border-border/70 bg-card"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 items-center justify-center rounded-md border bg-muted/60 font-mono text-xs font-semibold">
                        {task.roomNumber}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-foreground">{task.taskType}</span>
                          <span className="text-[11px] text-muted-foreground">· {task.roomType}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-0.5">
                          <span className="flex items-center gap-1">
                            <User className="size-3" />
                            {task.assignee}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3" />
                            {task.reportedTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge
                        variant={isUrgent ? "destructive" : "outline"}
                        className={
                          isUrgent
                            ? "px-1.5 py-0 text-[10px]"
                            : isHigh
                              ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0 text-[10px]"
                              : "px-1.5 py-0 text-[10px] text-muted-foreground"
                        }
                      >
                        {task.priority}
                      </Badge>
                    </div>
                  </div>

                  {task.notes && <p className="text-xs text-muted-foreground">{task.notes}</p>}

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/40">
                    <Badge variant="secondary" className="text-[10px] font-normal">
                      {task.floor} · {task.status}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => handleCompleteTurnover(task)}
                    >
                      <CheckCircle2 className="size-3.5 mr-1 text-emerald-500" />
                      Complete Turnover
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
