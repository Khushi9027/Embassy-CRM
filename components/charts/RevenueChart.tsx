// components/charts/RevenueChart.tsx
"use client";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export function RevenueChart({ data }: { data: { month: string; revenue: number; target: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={(v) => typeof v === "number" ? `₹${v / 100000}L` : String(v)} tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value) => typeof value === "number" ? `₹${(value / 100000).toFixed(1)}L` : String(value)} />
        <Legend />
        <Line type="monotone" dataKey="revenue" stroke="#8B1A1A" strokeWidth={2} dot={{ r: 4 }} name="Revenue" />
        <Line type="monotone" dataKey="target" stroke="#C9A84C" strokeWidth={2} strokeDasharray="5 5" name="Target" />
      </LineChart>
    </ResponsiveContainer>
  );
}