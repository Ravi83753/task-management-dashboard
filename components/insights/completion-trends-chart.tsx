"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { GlassmorphicCard } from "./glassmorphic-card"
import { TrendingUp } from "lucide-react"

interface CompletionTrendsChartProps {
  data: Array<{
    date: string
    completed: number
    created: number
  }>
}

export function CompletionTrendsChart({ data }: CompletionTrendsChartProps) {
  return (
    <GlassmorphicCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Task Completion Trends</h3>
          <p className="text-sm text-slate-400">30-day overview of task activity</p>
        </div>
        <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
          <TrendingUp className="h-5 w-5" />
        </div>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="createdGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} interval={4} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(100, 116, 139, 0.3)",
                borderRadius: "12px",
                backdropFilter: "blur(8px)",
              }}
              labelStyle={{ color: "#e2e8f0" }}
              itemStyle={{ color: "#e2e8f0" }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => <span className="text-slate-300 text-sm">{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="completed"
              name="Completed"
              stroke="#6366f1"
              strokeWidth={2}
              fill="url(#completedGradient)"
            />
            <Area
              type="monotone"
              dataKey="created"
              name="Created"
              stroke="#a855f7"
              strokeWidth={2}
              fill="url(#createdGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassmorphicCard>
  )
}
