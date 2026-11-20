"use client";

import * as React from "react";

import { Check, Clock, HeartPulse, Palmtree, UserCheck, UserRound, X } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";

interface LeaveRequestItem {
  id: string;
  name: string;
  department: string;
  type: "Vacation" | "Medical" | "Parental";
  dates: string;
  days: number;
}

const initialRequests: LeaveRequestItem[] = [
  {
    id: "LR-301",
    name: "Elena Rostova",
    department: "Engineering",
    type: "Vacation",
    dates: "Dec 22 – Dec 29",
    days: 5,
  },
  {
    id: "LR-302",
    name: "Marcus Vance",
    department: "Sales",
    type: "Medical",
    dates: "Nov 24 – Nov 26",
    days: 2,
  },
  {
    id: "LR-303",
    name: "Liam Gallagher",
    department: "Operations",
    type: "Parental",
    dates: "Dec 01 – Jan 15",
    days: 30,
  },
  {
    id: "LR-304",
    name: "Zoe Kravitz-Ross",
    department: "Human Resources",
    type: "Vacation",
    dates: "Dec 24 – Jan 02",
    days: 6,
  },
];

export function LeaveRequestsCard() {
  const [requests, setRequests] = React.useState(initialRequests);

  function handleAction(id: string, name: string, action: "approved" | "rejected") {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    if (action === "approved") {
      toast.success(`Leave request approved for ${name}`);
    } else {
      toast.error(`Leave request declined for ${name}`);
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
            <Clock className="size-4" />
          </div>
          <div>
            <CardTitle className="leading-none text-base">Leave & Absence Triage</CardTitle>
            <CardDescription className="mt-1 text-xs">
              {requests.length} pending time-off requests awaiting manager sign-off
            </CardDescription>
          </div>
        </div>

        <CardAction>
          <Badge variant="secondary" className="text-xs">
            {requests.length} Pending
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-3">
        {requests.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <UserCheck className="size-8 text-muted-foreground/60" />
            <p className="mt-2 font-medium text-foreground text-sm">All requests processed</p>
            <p className="text-muted-foreground text-xs">No pending leave approvals in the queue.</p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-border/50">
            {requests.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span className="bg-muted flex size-8 items-center justify-center rounded-md border font-medium text-xs text-muted-foreground">
                    {getInitials(item.name)}
                  </span>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-foreground text-sm">{item.name}</span>
                      <Badge variant="outline" className="h-4 px-1 text-[10px]">
                        {item.type === "Vacation" && <Palmtree className="mr-0.5 size-2.5 text-emerald-500" />}
                        {item.type === "Medical" && <HeartPulse className="mr-0.5 size-2.5 text-rose-500" />}
                        {item.type}
                      </Badge>
                    </div>
                    <span className="text-muted-foreground text-xs">
                      {item.dates} ({item.days} days) • {item.department}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    className="size-7 text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-emerald-400"
                    onClick={() => handleAction(item.id, item.name, "approved")}
                    aria-label={`Approve leave for ${item.name}`}
                  >
                    <Check className="size-4" />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    className="size-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => handleAction(item.id, item.name, "rejected")}
                    aria-label={`Decline leave for ${item.name}`}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Button variant="outline" size="sm" className="mt-2 w-full">
          Open Calendar Schedule
        </Button>
      </CardContent>
    </Card>
  );
}
