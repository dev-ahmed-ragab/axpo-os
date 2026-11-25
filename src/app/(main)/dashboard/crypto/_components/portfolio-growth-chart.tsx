"use client";

import * as React from "react";

import { format, parseISO } from "date-fns";
import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";

import { portfolioGrowthData } from "./crypto-data";

const chartConfig = {
  valuation: {
    label: "Treasury Net Worth",
    color: "var(--chart-1)",
  },
  netInflow: {
    label: "Cumulative Net Inflow",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function PortfolioGrowthChart() {
  const [timeframe, setTimeframe] = React.useState("90d");

  const filteredData = React.useMemo(() => {
    if (timeframe === "30d") return portfolioGrowthData.slice(-6);
    return portfolioGrowthData;
  }, [timeframe]);

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle className="leading-none">Treasury Valuation & Net Inflow</CardTitle>
        <CardDescription>Multi-asset composite valuation performance and cumulative liquidity growth.</CardDescription>
        <CardAction className="flex items-center gap-2">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger size="sm" className="w-28">
              <SelectValue placeholder="Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="30d">Last 30 Days</SelectItem>
                <SelectItem value="90d">Last 90 Days</SelectItem>
                <SelectItem value="1y">All Time (1Y)</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-80 w-full">
          <ComposedChart data={filteredData} margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="fillValuation" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-valuation)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--color-valuation)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeOpacity={0.5} />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) =>
                parseISO(value).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(val) => `$${(val / 1000000).toFixed(1)}M`}
            />

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  className="w-56"
                  indicator="line"
                  labelFormatter={(value) => format(parseISO(value), "d MMMM yyyy")}
                  formatter={(value, name) => {
                    const label = name === "valuation" ? "Valuation" : "Net Inflow";
                    return (
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-muted-foreground">{label}:</span>
                        <span className="font-mono font-medium">{formatCurrency(Number(value))}</span>
                      </div>
                    );
                  }}
                />
              }
            />

            <ChartLegend verticalAlign="top" content={<ChartLegendContent className="mb-4 justify-end" />} />

            <Area
              dataKey="valuation"
              type="natural"
              fill="url(#fillValuation)"
              stroke="var(--color-valuation)"
              strokeWidth={1.5}
              dot={false}
              fillOpacity={1}
            />
            <Line
              dataKey="netInflow"
              type="natural"
              stroke="var(--color-netInflow)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
