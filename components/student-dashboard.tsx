"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, BookOpen, AlertTriangle } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const deadlines = [
  { id: 1, title: "Math Assignment", subject: "Mathematics", dueDate: "2026-01-20", daysLeft: 3, priority: "high" },
  { id: 2, title: "History Essay", subject: "History", dueDate: "2026-01-22", daysLeft: 5, priority: "medium" },
  { id: 3, title: "Physics Lab Report", subject: "Physics", dueDate: "2026-01-25", daysLeft: 8, priority: "low" },
  { id: 4, title: "Literature Review", subject: "English", dueDate: "2026-01-28", daysLeft: 11, priority: "medium" },
  { id: 5, title: "Chemistry Quiz Prep", subject: "Chemistry", dueDate: "2026-01-19", daysLeft: 2, priority: "high" },
]

const subjectData = [
  { name: "Mathematics", value: 8, color: "#6366f1" },
  { name: "History", value: 5, color: "#22c55e" },
  { name: "Physics", value: 6, color: "#f59e0b" },
  { name: "English", value: 4, color: "#ec4899" },
  { name: "Chemistry", value: 3, color: "#8b5cf6" },
]

const priorityColors = {
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
}

export function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Student Dashboard</h1>
        <p className="text-muted-foreground">Track your academic deadlines and progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deadline Tracker */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Deadline Tracker
                </CardTitle>
                <CardDescription className="text-muted-foreground">Upcoming assignments and due dates</CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs">
                {deadlines.length} Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {deadlines.map((deadline) => (
                <div
                  key={deadline.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground text-sm">{deadline.title}</p>
                      <p className="text-xs text-muted-foreground">{deadline.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={priorityColors[deadline.priority]}>{deadline.priority}</Badge>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span className="text-xs">
                          {deadline.daysLeft <= 3 ? (
                            <span className="text-red-500 font-medium flex items-center gap-1">
                              <AlertTriangle className="h-3 w-3" />
                              {deadline.daysLeft}d left
                            </span>
                          ) : (
                            `${deadline.daysLeft}d left`
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subject Category Breakdown */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-card-foreground">Subject Category Breakdown</CardTitle>
            <CardDescription className="text-muted-foreground">Tasks distributed by subject</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--card-foreground))",
                    }}
                    formatter={(value: number) => [`${value} tasks`, "Count"]}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => <span className="text-muted-foreground text-sm">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
