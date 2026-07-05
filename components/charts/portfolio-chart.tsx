"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCurrency } from "@/lib/calculations";

export function PortfolioChart({ data, currency }: { data: Array<{ year: number; projected: number; target?: number }>; currency: string }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ left: 8, right: 12, top: 12, bottom: 4 }}>
          <defs>
            <linearGradient id="projected" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3dd6c4" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#3dd6c4" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 12 }} />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: "rgba(8,9,13,0.85)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 18,
              color: "white",
              backdropFilter: "blur(18px)",
            }}
            formatter={(value) => formatCurrency(Number(value), currency)}
          />
          <Area type="monotone" dataKey="projected" stroke="#3dd6c4" strokeWidth={3} fill="url(#projected)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
