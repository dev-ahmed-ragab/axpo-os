"use client";

import * as React from "react";

import {
  AlertCircle,
  CheckCircle2,
  ChefHat,
  Clock,
  CookingPot,
  Flame,
  Plus,
  RefreshCw,
  Timer,
  UtensilsCrossed,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { initialKdsTickets, type KdsTicket } from "./restaurant-data";

export function RestaurantKds() {
  const [tickets, setTickets] = React.useState<KdsTicket[]>(initialKdsTickets);

  const handleBumpTicket = (ticketId: string) => {
    setTickets((prev) => {
      const target = prev.find((t) => t.id === ticketId);
      if (!target) return prev;

      if (target.status === "Cooking") {
        toast.info(`Ticket ${ticketId} (Table ${target.tableNumber}) advanced to Plating.`);
        return prev.map((t) => (t.id === ticketId ? { ...t, status: "Plating" } : t));
      }
      if (target.status === "Plating") {
        toast.success(`Ticket ${ticketId} (Table ${target.tableNumber}) is Ready for Runner pickup!`);
        return prev.map((t) => (t.id === ticketId ? { ...t, status: "Ready" } : t));
      }
      if (target.status === "Ready") {
        toast.success(`Ticket ${ticketId} completed and cleared from KDS!`);
        return prev.filter((t) => t.id !== ticketId);
      }
      return prev;
    });
  };

  const handleResetKds = () => {
    setTickets(initialKdsTickets);
    toast.success("KDS orders refreshed to active shift queue");
  };

  const handleAddSampleTicket = () => {
    const newId = `KDS-${Math.floor(205 + Math.random() * 50)}`;
    const newTicket: KdsTicket = {
      id: newId,
      tableNumber: Math.floor(1 + Math.random() * 15),
      serverName: "Sarah M.",
      orderTime: "Just now",
      status: "Cooking",
      priority: "Normal",
      items: [
        { name: "Crispy Calamari Fritti", quantity: 1, course: "Starter" },
        { name: "Prime Dry-Aged Ribeye (14oz)", quantity: 1, course: "Main", notes: "Medium" },
      ],
    };
    setTickets((prev) => [newTicket, ...prev]);
    toast.success(`New order fired to kitchen: ${newId}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">Kitchen Display System (KDS)</CardTitle>
        <CardDescription>
          Expediter order rail, course timings, chef prep notes, and server runner dispatch.
        </CardDescription>
        <CardAction>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleAddSampleTicket}>
              <Plus data-icon="inline-start" />
              Fire Test Order
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={handleResetKds} aria-label="Reset kitchen orders">
              <RefreshCw />
            </Button>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0">
        {tickets.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <ChefHat className="size-10 text-muted-foreground/60 mb-2" />
            <h3 className="text-sm font-semibold">Kitchen Queue Clear</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              All pending orders have been plated and served. New tickets fired from POS will appear here automatically.
            </p>
            <Button variant="outline" size="sm" onClick={handleResetKds} className="mt-4">
              Reload Shift Tickets
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tickets.map((ticket) => {
              const isUrgent = ticket.priority === "Urgent";
              const isReady = ticket.status === "Ready";
              const isPlating = ticket.status === "Plating";

              return (
                <div
                  key={ticket.id}
                  className={`flex flex-col justify-between rounded-lg border transition-all ${
                    isUrgent
                      ? "border-rose-500/40 bg-rose-500/5 dark:bg-rose-500/10 shadow-xs"
                      : isReady
                        ? "border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10"
                        : "border-border/70 bg-card"
                  }`}
                >
                  {/* Ticket Header */}
                  <div className="border-b p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-semibold text-foreground">{ticket.id}</span>
                        <Badge
                          variant="outline"
                          className={
                            isUrgent
                              ? "border-rose-500/30 text-rose-600 dark:text-rose-400 font-semibold"
                              : "text-muted-foreground"
                          }
                        >
                          Table {ticket.tableNumber.toString().padStart(2, "0")}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {isUrgent && (
                          <Badge variant="destructive" className="gap-1 px-1.5 py-0 text-[10px]">
                            <Flame className="size-2.5" />
                            Urgent
                          </Badge>
                        )}
                        <Badge
                          variant="outline"
                          className={
                            isReady
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px]"
                              : isPlating
                                ? "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-[11px]"
                                : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[11px]"
                          }
                        >
                          {ticket.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="size-3" />
                        <span>Fired: {ticket.orderTime}</span>
                      </div>
                      <span>Server: {ticket.serverName}</span>
                    </div>
                  </div>

                  {/* Ticket Items Breakdown */}
                  <div className="flex-1 p-3 space-y-2.5 text-xs">
                    {ticket.items.map((item, idx) => (
                      <div key={`${item.name}-${idx}`} className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-foreground">{item.quantity}x</span>
                            <span className="font-medium text-foreground">{item.name}</span>
                          </div>
                          {item.notes && (
                            <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400 pl-5">
                              Note: {item.notes}
                            </p>
                          )}
                        </div>
                        <Badge variant="secondary" className="text-[10px] px-1 py-0 font-normal shrink-0">
                          {item.course}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  {/* Ticket Bump Action */}
                  <div className="border-t p-2.5 bg-muted/20">
                    <Button
                      variant={isReady ? "default" : isPlating ? "secondary" : "outline"}
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => handleBumpTicket(ticket.id)}
                    >
                      {ticket.status === "Cooking" && (
                        <>
                          <CookingPot className="size-3.5 mr-1 text-amber-500" />
                          Mark Plating
                        </>
                      )}
                      {ticket.status === "Plating" && (
                        <>
                          <ChefHat className="size-3.5 mr-1 text-sky-500" />
                          Ready for Runner
                        </>
                      )}
                      {ticket.status === "Ready" && (
                        <>
                          <CheckCircle2 className="size-3.5 mr-1 text-emerald-500" />
                          Bump & Complete
                        </>
                      )}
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
