"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartColors } from "./use-chart-colors";
import { formatCompact, formatCurrency } from "@/lib/utils";

type SeriesDatum = { label: string; income: number; expenses: number };

function TooltipCard({
  label,
  rows,
}: {
  label: string;
  rows: { name: string; value: number; color?: string; currency?: boolean }[];
}) {
  return (
    <div className="rounded-sm border border-line bg-surface px-3 py-2 shadow-lift">
      <p className="text-[0.5625rem] font-medium uppercase tracking-[0.12em] text-muted">
        {label}
      </p>
      <div className="mt-1.5 space-y-1">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center gap-2 text-[0.6875rem]">
            {row.color && (
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: row.color }}
                aria-hidden
              />
            )}
            <span className="text-muted">{row.name}</span>
            <span className="ml-auto font-semibold tabular">
              {row.currency === false
                ? formatCompact(row.value)
                : formatCurrency(row.value, true)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const axisTick = (color: string) => ({
  fill: color,
  fontSize: 10,
  fontFamily: "var(--font-inter)",
});

export function CashflowChart({
  data,
  height = 260,
  className,
}: {
  data: SeriesDatum[];
  height?: number;
  className?: string;
}) {
  const colors = useChartColors();
  const id = useId().replace(/:/g, "");

  return (
    <div style={{ height }} className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 4, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`income-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.chart[0]} stopOpacity={0.3} />
              <stop offset="100%" stopColor={colors.chart[0]} stopOpacity={0} />
            </linearGradient>
            <linearGradient id={`expense-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.chart[5]} stopOpacity={0.22} />
              <stop offset="100%" stopColor={colors.chart[5]} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            stroke={colors.line}
            strokeDasharray="3 5"
          />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            dy={8}
            interval="preserveStartEnd"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            tickFormatter={(value) => formatCompact(Number(value))}
            width={54}
          />
          <Tooltip
            cursor={{ stroke: colors.line, strokeDasharray: "3 3" }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <TooltipCard
                  label={String(label)}
                  rows={payload.map((entry) => ({
                    name: String(entry.name),
                    value: Number(entry.value),
                    color: entry.color,
                  }))}
                />
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke={colors.chart[0]}
            strokeWidth={2}
            fill={`url(#income-${id})`}
            activeDot={{ r: 3, strokeWidth: 0 }}
            animationDuration={900}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke={colors.chart[5]}
            strokeWidth={2}
            fill={`url(#expense-${id})`}
            activeDot={{ r: 3, strokeWidth: 0 }}
            animationDuration={900}
            animationBegin={150}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyBars({
  data,
  height = 260,
  className,
}: {
  data: SeriesDatum[];
  height?: number;
  className?: string;
}) {
  const colors = useChartColors();

  return (
    <div style={{ height }} className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 4, left: -16, bottom: 0 }} barGap={2}>
          <CartesianGrid vertical={false} stroke={colors.line} strokeDasharray="3 5" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            dy={8}
            interval="preserveStartEnd"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            tickFormatter={(value) => formatCompact(Number(value))}
            width={54}
          />
          <Tooltip
            cursor={{ fill: colors.line, opacity: 0.25 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <TooltipCard
                  label={String(label)}
                  rows={payload.map((entry) => ({
                    name: String(entry.name),
                    value: Number(entry.value),
                    color: entry.color,
                  }))}
                />
              );
            }}
          />
          <Bar
            dataKey="income"
            name="Income"
            fill={colors.chart[0]}
            radius={[3, 3, 0, 0]}
            maxBarSize={18}
            animationDuration={800}
          />
          <Bar
            dataKey="expenses"
            name="Expenses"
            fill={colors.chart[5]}
            radius={[3, 3, 0, 0]}
            maxBarSize={18}
            animationDuration={800}
            animationBegin={120}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BalanceLine({
  data,
  height = 200,
  className,
}: {
  data: { label: string; value: number }[];
  height?: number;
  className?: string;
}) {
  const colors = useChartColors();
  const id = useId().replace(/:/g, "");

  return (
    <div style={{ height }} className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`balance-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.chart[0]} stopOpacity={0.25} />
              <stop offset="100%" stopColor={colors.chart[0]} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={colors.line} strokeDasharray="3 5" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            dy={8}
            interval="preserveStartEnd"
            minTickGap={40}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            tickFormatter={(value) => formatCompact(Number(value))}
            width={54}
            domain={["dataMin - 2000", "dataMax + 2000"]}
          />
          <Tooltip
            cursor={{ stroke: colors.line, strokeDasharray: "3 3" }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <TooltipCard
                  label={String(label)}
                  rows={[
                    {
                      name: "Balance",
                      value: Number(payload[0].value),
                      color: colors.chart[0],
                    },
                  ]}
                />
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            name="Balance"
            stroke={colors.chart[0]}
            strokeWidth={2}
            fill={`url(#balance-${id})`}
            activeDot={{ r: 3, strokeWidth: 0 }}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const toneIndex: Record<string, number> = {
  chart1: 0,
  chart2: 1,
  chart3: 2,
  chart4: 3,
  chart5: 4,
  chart6: 5,
};

export function SpendingDonut({
  data,
  height = 200,
  centerLabel,
  centerValue,
  className,
}: {
  data: { category: string; value: number; tone: string }[];
  height?: number;
  centerLabel?: string;
  centerValue?: string;
  className?: string;
}) {
  const colors = useChartColors();

  return (
    <div className={`relative ${className ?? ""}`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="category"
            innerRadius={62}
            outerRadius={88}
            paddingAngle={2}
            cornerRadius={4}
            strokeWidth={0}
            animationDuration={800}
          >
            {data.map((entry) => (
              <Cell
                key={entry.category}
                fill={colors.chart[toneIndex[entry.tone] ?? 0]}
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const entry = payload[0];
              return (
                <TooltipCard
                  label={String(entry.name)}
                  rows={[
                    {
                      name: "Spent",
                      value: Number(entry.value),
                      color: entry.payload?.fill,
                    },
                  ]}
                />
              );
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      {(centerLabel || centerValue) && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {centerLabel && (
            <span className="text-[0.5625rem] font-medium uppercase tracking-[0.12em] text-muted">
              {centerLabel}
            </span>
          )}
          {centerValue && (
            <span className="mt-0.5 font-display text-lg font-semibold tracking-tight tabular">
              {centerValue}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function WeeklyBars({
  data,
  height = 160,
  className,
}: {
  data: { week: string; amount: number }[];
  height?: number;
  className?: string;
}) {
  const colors = useChartColors();

  return (
    <div style={{ height }} className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 0, left: -24, bottom: 0 }}>
          <XAxis
            dataKey="week"
            tickLine={false}
            axisLine={false}
            tick={axisTick(colors.muted)}
            dy={6}
          />
          <YAxis hide />
          <Tooltip
            cursor={{ fill: colors.line, opacity: 0.25 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <TooltipCard
                  label={String(label)}
                  rows={[
                    {
                      name: "Spent",
                      value: Number(payload[0].value),
                      color: colors.chart[0],
                    },
                  ]}
                />
              );
            }}
          />
          <Bar
            dataKey="amount"
            name="Spent"
            fill={colors.chart[0]}
            radius={[3, 3, 0, 0]}
            maxBarSize={26}
            animationDuration={700}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
