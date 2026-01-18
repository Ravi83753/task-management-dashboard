"use client"

import { GlassmorphicCard } from "./glassmorphic-card"
import { Calendar, BarChart3, Target, Flame } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

interface UserStats {
  peakProductivityDay: string
  peakDayTasks: number
  averageTasksPerWeek: number
  priorityDistribution: {
    high: number
    medium: number
    low: number
  }
  currentStreak: number
}

interface StatsCardsProps {
  stats: UserStats | null
  loading: boolean
}

const PRIORITY_COLORS = ["#ef4444", "#f59e0b", "#22c55e"]

export function StatsCards({ stats, loading }: StatsCardsProps) {
  if (loading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <GlassmorphicCard key={i} className="p-6 h-48">
            <div className="animate-pulse space-y-4">
              <div className="h-4 w-24 bg-slate-700/50 rounded" />
              <div className="h-8 w-32 bg-slate-700/50 rounded" />
              <div className="h-3 w-40 bg-slate-700/50 rounded" />
            </div>
          </GlassmorphicCard>
        ))}
      </div>
    )
  }

  const priorityData = [
    { name: "High", value: stats.priorityDistribution.high },
    { name: "Medium", value: stats.priorityDistribution.medium },
    { name: "Low", value: stats.priorityDistribution.low },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Peak Productivity Day */}
      <GlassmorphicCard className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-400 mb-1">Peak Productivity Day</p>
            <h4 className="text-2xl font-bold text-slate-100">{stats.peakProductivityDay}</h4>
            <p className="text-sm text-indigo-400 mt-2">{stats.peakDayTasks} tasks completed on avg</p>
          </div>
          <div className="p-3 rounded-xl bg-indigo-500/20">
            <Calendar className="h-6 w-6 text-indigo-400" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Flame className="h-4 w-4 text-orange-400" />
          <span className="text-sm text-slate-300">{stats.currentStreak} day streak</span>
        </div>
      </GlassmorphicCard>

      {/* Average Tasks Per Week */}
      <GlassmorphicCard className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-400 mb-1">Average Tasks / Week</p>
            <h4 className="text-2xl font-bold text-slate-100">{stats.averageTasksPerWeek}</h4>
            <p className="text-sm text-emerald-400 mt-2">+12% from last month</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/20">
            <BarChart3 className="h-6 w-6 text-emerald-400" />
          </div>
        </div>
        <div className="mt-4 h-2 bg-slate-700/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
            style={{ width: `${Math.min((stats.averageTasksPerWeek / 40) * 100, 100)}%` }}
          />
        </div>
      </GlassmorphicCard>

      {/* Priority Distribution */}
      <GlassmorphicCard className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-sm text-slate-400 mb-1">Priority Distribution</p>
            <p className="text-xs text-slate-500">Current task breakdown</p>
          </div>
          <div className="p-3 rounded-xl bg-purple-500/20">
            <Target className="h-6 w-6 text-purple-400" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-24 h-24">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={25}
                  outerRadius={40}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {priorityData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    border: "1px solid rgba(100, 116, 139, 0.3)",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "#e2e8f0" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-2">
            {priorityData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PRIORITY_COLORS[index] }} />
                  <span className="text-slate-300">{item.name}</span>
                </div>
                <span className="text-slate-400">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassmorphicCard>
    </div>
  )
}
