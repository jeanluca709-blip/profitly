"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { formatCurrency } from "@/lib/utils";

export function TrendChart({
  data,
  mode = "net",
}: {
  data: Array<{ month: string; income: number; expenses: number; net: number }>;
  mode?: "net" | "flow";
}) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="profitlyNet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="profitlyIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a7f3d0" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#a7f3d0" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="profitlyExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fda4af" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#fda4af" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            tickFormatter={(value) => formatCurrency(Number(value))}
            width={85}
          />
          <Tooltip
            contentStyle={{
              background: "#0f172a",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 18,
              color: "#fff",
            }}
            formatter={(value: number) => formatCurrency(value)}
          />
          {mode === "net" ? (
            <Area type="monotone" dataKey="net" stroke="#34d399" strokeWidth={2.5} fill="url(#profitlyNet)" />
          ) : (
            <>
              <Area type="monotone" dataKey="income" stroke="#a7f3d0" strokeWidth={2} fill="url(#profitlyIncome)" />
              <Area type="monotone" dataKey="expenses" stroke="#fda4af" strokeWidth={2} fill="url(#profitlyExpenses)" />
            </>
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
