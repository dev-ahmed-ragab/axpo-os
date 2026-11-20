"use client";

import * as React from "react";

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

const headcountMonthlyData = [
  { month: "Jan", fullTime: 980, contractors: 110, total: 1090 },
  { month: "Feb", fullTime: 995, contractors: 115, total: 1110 },
  { month: "Mar", fullTime: 1015, contractors: 118, total: 1133 },
  { month: "Apr", fullTime: 1030, contractors: 122, total: 1152 },
  { month: "May", fullTime: 1055, contractors: 126, total: 1181 },
  { month: "Jun", fullTime: 1070, contractors: 130, total: 1200 },
  { month: "Jul", fullTime: 1088, contractors: 128, total: 1216 },
  { month: "Aug", fullTime: 1105, contractors: 132, total: 1237 },
  { month: "Sep", fullTime: 1120, contractors: 135, total: 1255 },
  { month: "Oct", fullTime: 1132, contractors: 138, total: 1270 },
  { month: "Nov", fullTime: 1140, contractors: 140, total: 1280 },
  { month: "Dec", fullTime: 1144, contractors: 140, total: 1284 },
];

const headcountChartConfig = {
  fullTime: {
    label: "Full-Time Staff",
    color: "var(--chart-1)",
  },
  contractors: {
    label: "Contractors & Temp",
    color: "var(--chart-2)",
  },
  total: {
    label: "Total Workforce",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

export function HeadcountGrowthChart() {
  const [period, setPeriod] = React.useState("12-months");

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div>
          <CardTitle className="leading-none">Workforce Trajectory & Growth</CardTitle>
          <CardDescription className="mt-1.5">
            Rolling monthly additions across full-time core personnel and flexible contractors.
          </CardDescription>
        </div>

        <CardAction>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger size="sm" className="w-36">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="12-months">Last 12 Months</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="last-year">Prior Fiscal Year</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <ChartContainer config={headcountChartConfig} className="aspect-auto h-72 w-full">
          <ComposedChart data={headcountMonthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="fillFullTime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-fullTime)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--color-fullTime)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fillContractors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-contractors)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-contractors)" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} strokeOpacity={0.4} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} domain={["dataMin - 100", "dataMax + 100"]} />

            <ChartTooltip content={<ChartTooltipContent indicator="dot" className="w-48" />} />
            <ChartLegend verticalAlign="top" content={<ChartLegendContent className="mb-4 justify-end" />} />

            <Area
              dataKey="fullTime"
              type="monotone"
              fill="url(#fillFullTime)"
              stroke="var(--color-fullTime)"
              strokeWidth={2}
            />
            <Area
              dataKey="contractors"
              type="monotone"
              fill="url(#fillContractors)"
              stroke="var(--color-contractors)"
              strokeWidth={1.5}
            />
            <Line
              dataKey="total"
              type="monotone"
              stroke="var(--color-total)"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
