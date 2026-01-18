"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Code, GitBranch, Bug, Rocket } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const velocityData = [
  { sprint: "Sprint 1", velocity: 24, committed: 28 },
  { sprint: "Sprint 2", velocity: 32, committed: 30 },
  { sprint: "Sprint 3", velocity: 28, committed: 32 },
  { sprint: "Sprint 4", velocity: 35, committed: 35 },
  { sprint: "Sprint 5", velocity: 42, committed: 40 },
  { sprint: "Sprint 6", velocity: 38, committed: 42 },
]

const inProgressTasks = [
  { id: 1, title: "Implement OAuth2 flow", type: "feature", points: 5, branch: "feat/oauth2" },
  { id: 2, title: "Fix memory leak in worker", type: "bug", points: 3, branch: "fix/memory-leak" },
  { id: 3, title: "Refactor API endpoints", type: "refactor", points: 8, branch: "refactor/api" },
  { id: 4, title: "Add unit tests for auth", type: "test", points: 3, branch: "test/auth-unit" },
]

const typeIcons = {
  feature: <Rocket className="h-4 w-4" />,
  bug: <Bug className="h-4 w-4" />,
  refactor: <Code className="h-4 w-4" />,
  test: <GitBranch className="h-4 w-4" />,
}

const typeColors = {
  feature: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  bug: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  refactor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  test: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
}

export function DeveloperDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Developer Dashboard</h1>
        <p className="text-muted-foreground">Track your sprint velocity and in-progress work</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sprint Velocity Chart */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Sprint Velocity
                </CardTitle>
                <CardDescription className="text-muted-foreground">Story points completed per sprint</CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +12% trend
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={velocityData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis
                    dataKey="sprint"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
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
                        {value === "velocity" ? "Completed" : "Committed"}
                      </span>
                    )}
                  />
                  <Line
                    type="monotone"
                    dataKey="velocity"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={{ fill: "#6366f1", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="committed"
                    stroke="#22c55e"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: "#22c55e", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Kanban Quick View */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  In-Progress Tasks
                </CardTitle>
                <CardDescription className="text-muted-foreground">Quick view of your active work</CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs">
                {inProgressTasks.reduce((sum, task) => sum + task.points, 0)} pts
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {inProgressTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded ${typeColors[task.type]}`}>{typeIcons[task.type]}</div>
                      <p className="font-medium text-card-foreground text-sm">{task.title}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {task.points} pts
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <GitBranch className="h-3 w-3" />
                    <code className="px-1.5 py-0.5 bg-muted rounded text-xs">{task.branch}</code>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
