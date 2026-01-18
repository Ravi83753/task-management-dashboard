"use client"

import { GlassmorphicCard } from "./glassmorphic-card"
import { Clock, Zap, Target, Activity } from "lucide-react"

interface ProductivityAnalysis {
  productivityScore: number
  averageFocusTime: number
  completionRate: number
  mostProductiveHour: string
  totalCompleted: number
  totalCreated: number
}

interface ProductivityMetricsProps {
  data: ProductivityAnalysis | null
  loading: boolean
}

export function ProductivityMetrics({ data, loading }: ProductivityMetricsProps) {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <GlassmorphicCard key={i} className="p-5">
            <div className="animate-pulse space-y-3">
              <div className="h-3 w-20 bg-slate-700/50 rounded" />
              <div className="h-6 w-16 bg-slate-700/50 rounded" />
            </div>
          </GlassmorphicCard>
        ))}
      </div>
    )
  }

  const metrics = [
    {
      label: "Productivity Score",
      value: `${data.productivityScore}%`,
      icon: Zap,
      color: "indigo",
      bgColor: "bg-indigo-500/20",
      textColor: "text-indigo-400",
    },
    {
      label: "Avg Focus Time",
      value: `${data.averageFocusTime}h`,
      icon: Clock,
      color: "emerald",
      bgColor: "bg-emerald-500/20",
      textColor: "text-emerald-400",
    },
    {
      label: "Completion Rate",
      value: `${data.completionRate}%`,
      icon: Target,
      color: "purple",
      bgColor: "bg-purple-500/20",
      textColor: "text-purple-400",
    },
    {
      label: "Peak Hour",
      value: data.mostProductiveHour,
      icon: Activity,
      color: "amber",
      bgColor: "bg-amber-500/20",
      textColor: "text-amber-400",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <GlassmorphicCard key={metric.label} className="p-5">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${metric.bgColor}`}>
              <metric.icon className={`h-5 w-5 ${metric.textColor}`} />
            </div>
            <div>
              <p className="text-xs text-slate-400">{metric.label}</p>
              <p className={`text-xl font-bold ${metric.textColor}`}>{metric.value}</p>
            </div>
          </div>
        </GlassmorphicCard>
      ))}
    </div>
  )
}
