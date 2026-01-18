"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, TrendingUp, CheckCircle2 } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const teamProductivityData = [
  { name: "Alice", completed: 28, inProgress: 5 },
  { name: "Bob", completed: 22, inProgress: 8 },
  { name: "Carol", completed: 35, inProgress: 3 },
  { name: "David", completed: 18, inProgress: 10 },
  { name: "Eve", completed: 32, inProgress: 6 },
]

const completionRate = 78

export function PMDashboard() {
  const circumference = 2 * Math.PI * 80
  const strokeDashoffset = circumference - (completionRate / 100) * circumference

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Project Manager Dashboard</h1>
        <p className="text-muted-foreground">High-level team analytics and project overview</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Productivity Chart */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Team Productivity
                </CardTitle>
                <CardDescription className="text-muted-foreground">Tasks completed by team member</CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />5 members
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={teamProductivityData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={true} vertical={false} />
                  <XAxis
                    type="number"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    width={50}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))",
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => (
                      <span className="text-muted-foreground text-sm">
                        {value === "completed" ? "Completed" : "In Progress"}
                      </span>
                    )}
                  />
                  <Bar dataKey="completed" stackId="a" fill="#6366f1" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="inProgress" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Completion Rate Gauge */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Overall Completion Rate
                </CardTitle>
                <CardDescription className="text-muted-foreground">Project milestone progress</CardDescription>
              </div>
              <Badge
                variant="secondary"
                className={`text-xs ${completionRate >= 75 ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : ""}`}
              >
                On Track
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-72">
              <div className="relative">
                <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
                  {/* Background circle */}
                  <circle cx="100" cy="100" r="80" fill="none" stroke="hsl(var(--muted))" strokeWidth="16" />
                  {/* Progress circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-foreground">{completionRate}%</span>
                  <span className="text-sm text-muted-foreground">Complete</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-6 w-full max-w-sm">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-green-500 mb-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-lg font-semibold">135</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Completed</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-primary mb-1">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-lg font-semibold">32</span>
                  </div>
                  <span className="text-xs text-muted-foreground">In Progress</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                    <Target className="h-4 w-4" />
                    <span className="text-lg font-semibold">6</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Remaining</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
