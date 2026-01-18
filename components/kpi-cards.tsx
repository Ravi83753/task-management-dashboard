"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Clock, ListChecks, TrendingUp, ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

const kpiData = [
  {
    title: "Total Tasks",
    value: "248",
    change: "+12%",
    trend: "up",
    icon: ListChecks,
    description: "from last month",
  },
  {
    title: "Completed Tasks",
    value: "186",
    change: "+8%",
    trend: "up",
    icon: CheckCircle2,
    description: "from last month",
  },
  {
    title: "Pending Tasks",
    value: "62",
    change: "-5%",
    trend: "down",
    icon: Clock,
    description: "from last month",
  },
  {
    title: "Completion Rate",
    value: "75%",
    change: "+3%",
    trend: "up",
    icon: TrendingUp,
    description: "from last month",
  },
]

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.title} className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                <p className="text-2xl font-bold mt-1 text-card-foreground">{kpi.value}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-primary/10">
                <kpi.icon className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3">
              <span
                className={cn(
                  "flex items-center text-xs font-medium",
                  kpi.trend === "up" ? "text-emerald-500" : "text-red-500",
                )}
              >
                {kpi.trend === "up" ? <ArrowUp className="h-3 w-3 mr-0.5" /> : <ArrowDown className="h-3 w-3 mr-0.5" />}
                {kpi.change}
              </span>
              <span className="text-xs text-muted-foreground">{kpi.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
