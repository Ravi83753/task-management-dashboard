"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const recentTasks = [
  {
    id: 1,
    title: "Design system documentation",
    priority: "High",
    status: "In Progress",
    assignee: { name: "Sarah Chen", avatar: "SC" },
    dueDate: "Jan 18",
  },
  {
    id: 2,
    title: "API integration for dashboard",
    priority: "Critical",
    status: "Review",
    assignee: { name: "Mike Ross", avatar: "MR" },
    dueDate: "Jan 19",
  },
  {
    id: 3,
    title: "User feedback analysis",
    priority: "Medium",
    status: "Completed",
    assignee: { name: "Emma Wilson", avatar: "EW" },
    dueDate: "Jan 17",
  },
  {
    id: 4,
    title: "Performance optimization",
    priority: "Low",
    status: "Todo",
    assignee: { name: "John Doe", avatar: "JD" },
    dueDate: "Jan 22",
  },
]

const priorityColors: Record<string, string> = {
  Critical: "bg-red-500/10 text-red-500 border-red-500/20",
  High: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  Medium: "bg-primary/10 text-primary border-primary/20",
  Low: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
}

const statusColors: Record<string, string> = {
  "In Progress": "bg-blue-500/10 text-blue-500",
  Review: "bg-amber-500/10 text-amber-500",
  Completed: "bg-emerald-500/10 text-emerald-500",
  Todo: "bg-muted text-muted-foreground",
}

export function RecentTasks({ onViewAll }: { onViewAll?: () => void }) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold text-card-foreground">Recent Tasks</CardTitle>
        <Button variant="ghost" size="sm" className="text-primary text-sm" onClick={onViewAll}>
          View all
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarImage src={`/.jpg?height=32&width=32&query=${task.assignee.name}`} />
                  <AvatarFallback className="bg-primary/20 text-primary text-xs">{task.assignee.avatar}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate text-card-foreground">{task.title}</p>
                  <p className="text-xs text-muted-foreground">Due {task.dueDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="outline" className={cn("hidden sm:inline-flex text-xs", priorityColors[task.priority])}>
                  {task.priority}
                </Badge>
                <Badge className={cn("text-xs", statusColors[task.status])}>{task.status}</Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
