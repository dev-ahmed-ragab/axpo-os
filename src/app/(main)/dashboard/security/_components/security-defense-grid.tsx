"use client";

import * as React from "react";

import { Activity, Check, Eye, Lock, Radar, ShieldAlert, ShieldCheck } from "lucide-react";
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
  type DefenseNodeStatus,
  securityDefenseNodes as initialNodes,
  type SecurityDefenseNode,
  type SecurityEnvironment,
} from "./security-data";

const environmentOptions: ("All" | SecurityEnvironment)[] = [
  "All",
  "Edge WAF",
  "Production",
  "Internal IAM",
  "Database Vault",
];

const statusOptions: ("All" | DefenseNodeStatus)[] = ["All", "Protected", "Alert", "Scanning", "Mitigated"];

export function SecurityDefenseGrid() {
  const [nodes, setNodes] = React.useState<SecurityDefenseNode[]>(initialNodes);
  const [selectedEnvironment, setSelectedEnvironment] = React.useState<"All" | SecurityEnvironment>("All");
  const [selectedStatus, setSelectedStatus] = React.useState<"All" | DefenseNodeStatus>("All");
  const [selectedNode, setSelectedNode] = React.useState<SecurityDefenseNode | null>(null);

  const filteredNodes = React.useMemo(() => {
    return nodes.filter((node) => {
      const envMatch = selectedEnvironment === "All" || node.environment === selectedEnvironment;
      const statusMatch = selectedStatus === "All" || node.status === selectedStatus;
      return envMatch && statusMatch;
    });
  }, [nodes, selectedEnvironment, selectedStatus]);

  const statusCounts = React.useMemo(() => {
    return {
      Protected: nodes.filter((n) => n.status === "Protected").length,
      Alert: nodes.filter((n) => n.status === "Alert").length,
      Scanning: nodes.filter((n) => n.status === "Scanning").length,
      Mitigated: nodes.filter((n) => n.status === "Mitigated").length,
    };
  }, [nodes]);

  const handleRunScan = (node: SecurityDefenseNode) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === node.id ? { ...n, status: "Scanning", notes: "Deep posture scan running" } : n)),
    );
    toast.info(`Security scan initiated for ${node.name}`, {
      description: `${node.framework} · ${node.region}`,
    });
    setSelectedNode(null);
  };

  const handleIsolateNode = (node: SecurityDefenseNode) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === node.id ? { ...n, status: "Mitigated", notes: "Traffic isolated to quarantine pool" } : n,
      ),
    );
    toast.warning(`Isolated ${node.name} from public ingress`, {
      description: "Zero-trust quarantine policy applied.",
    });
    setSelectedNode(null);
  };

  const handleClearAlert = (node: SecurityDefenseNode) => {
    setNodes((prev) => prev.map((n) => (n.id === node.id ? { ...n, status: "Protected", notes: undefined } : n)));
    toast.success(`Alert cleared for ${node.name}. Node marked Protected.`);
    setSelectedNode(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">Defense Nodes &amp; Compliance Zones</CardTitle>
        <CardDescription>
          Live WAF gateways, IAM brokers, and encrypted vaults with instant scan and isolation controls.
        </CardDescription>
        <CardAction>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-emerald-500" />
              {statusCounts.Protected} Protected
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-rose-500" />
              {statusCounts.Alert} Alert
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-sky-500" />
              {statusCounts.Scanning} Scanning
            </span>
            <span className="text-muted-foreground/40">•</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="size-2 rounded-full bg-amber-500" />
              {statusCounts.Mitigated} Mitigated
            </span>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        <div className="flex flex-col gap-2.5 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {environmentOptions.map((env) => (
              <Button
                key={env}
                variant={selectedEnvironment === env ? "secondary" : "ghost"}
                size="sm"
                className="h-8 text-xs font-medium"
                onClick={() => setSelectedEnvironment(env)}
              >
                {env === "All" ? "All Zones" : env}
              </Button>
            ))}
          </div>

          <Select value={selectedStatus} onValueChange={(v) => setSelectedStatus(v as "All" | DefenseNodeStatus)}>
            <SelectTrigger size="sm" className="w-40" aria-label="Filter defense nodes by status">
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

        {filteredNodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <ShieldCheck className="size-8 text-muted-foreground/60 mb-2" />
            <p className="text-sm font-medium">No defense nodes match the selected zone and status.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setSelectedEnvironment("All");
                setSelectedStatus("All");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredNodes.map((node) => {
              const isProtected = node.status === "Protected";
              const isAlert = node.status === "Alert";
              const isScanning = node.status === "Scanning";
              const isMitigated = node.status === "Mitigated";

              return (
                <div
                  key={node.id}
                  className={`group relative flex flex-col justify-between rounded-lg border p-3 text-left transition-all hover:shadow-xs ${
                    isAlert
                      ? "border-rose-500/40 bg-rose-500/5 dark:bg-rose-500/10"
                      : isScanning
                        ? "border-sky-500/30 bg-sky-500/5 dark:bg-sky-500/10"
                        : isMitigated
                          ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
                          : "border-border/60 bg-card hover:border-emerald-500/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate" title={node.name}>
                        {node.name}
                      </p>
                      <span className="text-[11px] text-muted-foreground">
                        {node.environment} · {node.framework}
                      </span>
                    </div>

                    {isProtected && (
                      <Badge
                        variant="outline"
                        className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] px-1.5 py-0 shrink-0"
                      >
                        Protected
                      </Badge>
                    )}
                    {isAlert && (
                      <Badge variant="destructive" className="text-[10px] px-1.5 py-0 shrink-0">
                        Alert
                      </Badge>
                    )}
                    {isScanning && (
                      <Badge
                        variant="outline"
                        className="border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-[10px] px-1.5 py-0 shrink-0"
                      >
                        Scanning
                      </Badge>
                    )}
                    {isMitigated && (
                      <Badge
                        variant="outline"
                        className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] px-1.5 py-0 shrink-0"
                      >
                        Mitigated
                      </Badge>
                    )}
                  </div>

                  <div className="my-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between text-muted-foreground tabular-nums">
                      <span>Blocked hits:</span>
                      <span className="font-semibold text-foreground">{node.blockedRequests.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                      <span>Region: {node.region}</span>
                      <span>Latency: {node.latencyMs}ms</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 pt-2 border-t border-border/40">
                    {isProtected && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={() => handleRunScan(node)}
                      >
                        <Radar className="size-3 mr-1 text-sky-500" />
                        Run Scan
                      </Button>
                    )}
                    {isAlert && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={() => handleIsolateNode(node)}
                      >
                        <Lock className="size-3 mr-1 text-rose-500" />
                        Isolate Node
                      </Button>
                    )}
                    {(isScanning || isMitigated) && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 h-7 text-xs font-normal"
                        onClick={() => handleClearAlert(node)}
                      >
                        <Check className="size-3 mr-1 text-emerald-500" />
                        Clear Alert
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 shrink-0"
                      onClick={() => setSelectedNode(node)}
                      aria-label={`View ${node.name} details`}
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

      <Dialog open={!!selectedNode} onOpenChange={(open) => !open && setSelectedNode(null)}>
        {selectedNode && (
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <span>{selectedNode.name}</span>
                <Badge variant="outline">{selectedNode.framework}</Badge>
              </DialogTitle>
              <DialogDescription>
                {selectedNode.environment} · Region {selectedNode.region}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-lg border p-3 bg-muted/20">
                <div>
                  <span className="text-xs text-muted-foreground">Status</span>
                  <p className="font-medium">{selectedNode.status}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Blocked Hits (24h)</span>
                  <p className="font-medium tabular-nums">{selectedNode.blockedRequests.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Edge Latency</span>
                  <p className="font-medium tabular-nums">{selectedNode.latencyMs} ms</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Compliance</span>
                  <p className="font-medium">{selectedNode.framework}</p>
                </div>
                {selectedNode.notes && (
                  <div className="col-span-2 border-t pt-2">
                    <span className="text-xs text-muted-foreground">Telemetry Notes</span>
                    <p className="text-xs text-foreground mt-0.5 flex items-center gap-1.5">
                      <Activity className="size-3.5 text-muted-foreground shrink-0" />
                      {selectedNode.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              {selectedNode.status === "Alert" ? (
                <Button onClick={() => handleIsolateNode(selectedNode)} className="w-full sm:w-auto">
                  <ShieldAlert className="size-4 mr-1.5" />
                  Isolate Node
                </Button>
              ) : (
                <Button onClick={() => handleRunScan(selectedNode)} className="w-full sm:w-auto">
                  <Radar className="size-4 mr-1.5" />
                  Run Posture Scan
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </Card>
  );
}
