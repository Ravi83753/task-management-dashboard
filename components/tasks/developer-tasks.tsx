"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TaskFilters, type Status, type Priority } from "./task-filters"
import { Bug, Sparkles, RefreshCw, ArrowUpDown, Calendar, GripVertical, Plus, Pencil, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { TaskModal, type TaskData } from "./task-modal"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Task extends TaskData {
  storyPoints?: number
  dueDate: Date
}

const categoryConfig = {
  bug: {
    label: "Bug",
    icon: Bug,
    color: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800",
  },
  feature: {
    label: "Feature",
    icon: Sparkles,
    color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800",
  },
  refactor: {
    label: "Refactor",
    icon: RefreshCw,
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800",
  },
}

const priorityColors = {
  low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  medium: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  high: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
}

// Sample data
const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Fix authentication token expiration",
    category: "bug",
    status: "in-progress",
    priority: "high",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    storyPoints: 3,
  },
  {
    id: "2",
    title: "Implement dark mode toggle",
    category: "feature",
    status: "todo",
    priority: "medium",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    storyPoints: 5,
  },
  {
    id: "3",
    title: "Optimize database queries",
    category: "refactor",
    status: "todo",
    priority: "high",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    storyPoints: 8,
  },
  {
    id: "4",
    title: "Add user profile settings",
    category: "feature",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    storyPoints: 5,
  },
  {
    id: "5",
    title: "Memory leak in dashboard",
    category: "bug",
    status: "todo",
    priority: "high",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    storyPoints: 2,
  },
  {
    id: "6",
    title: "Refactor API error handling",
    category: "refactor",
    status: "completed",
    priority: "medium",
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    storyPoints: 3,
  },
  {
    id: "7",
    title: "Add export to CSV feature",
    category: "feature",
    status: "completed",
    priority: "low",
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    storyPoints: 3,
  },
  {
    id: "8",
    title: "Fix mobile responsive issues",
    category: "bug",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    storyPoints: 2,
  },
]

type SortBy = "priority" | "dueDate" | "storyPoints"

export function DeveloperTasks() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilters, setStatusFilters] = useState<Status[]>([])
  const [priorityFilters, setPriorityFilters] = useState<Priority[]>([])
  const [sortBy, setSortBy] = useState<SortBy>("priority") // Default: Priority for developers
  const [activeCategory, setActiveCategory] = useState<string>("all")

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentTask, setCurrentTask] = useState<Task | null>(null)

  // Delete Dialog State
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null)

  const filteredTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilters.length === 0 || statusFilters.includes(task.status)
      const matchesPriority = priorityFilters.length === 0 || priorityFilters.includes(task.priority)
      const matchesCategory = activeCategory === "all" || task.category === activeCategory
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory
    })

    // Sort tasks
    filtered.sort((a, b) => {
      if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      } else if (sortBy === "dueDate") {
        return a.dueDate.getTime() - b.dueDate.getTime()
      } else {
        return (b.storyPoints || 0) - (a.storyPoints || 0)
      }
    })

    return filtered
  }, [tasks, searchQuery, statusFilters, priorityFilters, sortBy, activeCategory])

  // Group tasks by status for Kanban view
  const inProgressTasks = filteredTasks.filter((t) => t.status === "in-progress")

  const updateTaskStatus = (taskId: string, newStatus: Status) => {
    setTasks(tasks.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task)))
  }

  const handleSaveTask = (taskData: TaskData) => {
    if (currentTask) {
      // Update
      setTasks(tasks.map(t => t.id === currentTask.id ? {
        ...t,
        ...taskData,
        dueDate: new Date(taskData.dueDate!),
      } : t))
    } else {
      // Create
      const newTask: Task = {
        ...taskData,
        id: Math.random().toString(36).substr(2, 9),
        dueDate: new Date(taskData.dueDate!),
        storyPoints: 1 // Default story point
      }
      setTasks([newTask, ...tasks])
    }
    setCurrentTask(null)
  }

  const handleDeleteTask = () => {
    if (taskToDelete) {
      setTasks(tasks.filter(t => t.id !== taskToDelete))
      setIsDeleteDialogOpen(false)
      setTaskToDelete(null)
    }
  }

  const openEditModal = (task: Task) => {
    setCurrentTask(task)
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Sprint Tasks</h2>
          <p className="text-muted-foreground">Track bugs, features, and refactoring work</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => { setCurrentTask(null); setIsModalOpen(true); }} className="gap-2">
            <Plus className="h-4 w-4" /> Add Task
          </Button>
        </div>
      </div>

      {/* Sort Options */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Sort by:</span>
        <Button
          variant={sortBy === "priority" ? "default" : "outline"}
          size="sm"
          onClick={() => setSortBy("priority")}
          className="gap-1"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          Priority
        </Button>
        <Button
          variant={sortBy === "dueDate" ? "default" : "outline"}
          size="sm"
          onClick={() => setSortBy("dueDate")}
          className="gap-1"
        >
          <Calendar className="h-3.5 w-3.5" />
          Due Date
        </Button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <Button variant={activeCategory === "all" ? "default" : "outline"} size="sm" onClick={() => setActiveCategory("all")}>
          All Tasks
        </Button>
        {(Object.keys(categoryConfig) as Array<keyof typeof categoryConfig>).map((cat) => {
          const config = categoryConfig[cat]
          const Icon = config.icon
          return (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className="gap-1.5"
            >
              <Icon className="h-3.5 w-3.5" />
              {config.label}
            </Button>
          )
        })}
      </div>

      {/* Filters */}
      <TaskFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilters={statusFilters}
        setStatusFilters={setStatusFilters}
        priorityFilters={priorityFilters}
        setPriorityFilters={setPriorityFilters}
      />

      {/* Kanban Quick View - In Progress */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            In Progress
            <Badge variant="secondary" className="ml-2">
              {inProgressTasks.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {inProgressTasks.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-4">No tasks in progress</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {inProgressTasks.map((task) => {
                const config = categoryConfig[task.category as keyof typeof categoryConfig]
                const Icon = config.icon
                return (
                  <div
                    key={task.id}
                    className="bg-card border rounded-lg p-3 hover:shadow-md transition-shadow cursor-move"
                  >
                    <div className="flex items-start gap-2">
                      <GripVertical className="h-4 w-4 text-muted-foreground/50 mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{task.title}</p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <Badge variant="outline" className={cn("text-xs", config.color)}>
                            <Icon className="h-3 w-3 mr-1" />
                            {config.label}
                          </Badge>
                          <Badge className={cn("text-xs", priorityColors[task.priority])}>{task.priority}</Badge>
                          {task.storyPoints && (
                            <Badge variant="outline" className="text-xs">
                              {task.storyPoints} pts
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => openEditModal(task)}>
                          <Pencil className="h-3 w-3 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setTaskToDelete(task.id); setIsDeleteDialogOpen(true); }}>
                          <Trash2 className="h-3 w-3 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* All Tasks List */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">All Sprint Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredTasks.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No tasks match your filters</p>
            ) : (
              filteredTasks.map((task) => {
                const config = categoryConfig[task.category as keyof typeof categoryConfig]
                const Icon = config.icon
                return (
                  <div
                    key={task.id}
                    className={cn(
                      "flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors",
                      task.status === "completed" && "opacity-60",
                    )}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={cn(
                            "font-medium text-sm",
                            task.status === "completed" && "line-through text-muted-foreground",
                          )}
                        >
                          {task.title}
                        </span>
                        <Badge variant="outline" className={cn("text-xs", config.color)}>
                          <Icon className="h-3 w-3 mr-1" />
                          {config.label}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        <Badge className={cn("text-xs", priorityColors[task.priority])}>{task.priority}</Badge>
                        {task.storyPoints && (
                          <Badge variant="outline" className="text-xs">
                            {task.storyPoints} story points
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEditModal(task)}>
                        <Pencil className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => { setTaskToDelete(task.id); setIsDeleteDialogOpen(true); }}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                      <select
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task.id, e.target.value as Status)}
                        className="text-xs border rounded-md px-2 py-1 bg-background ml-2"
                      >
                        <option value="todo">Todo</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>

      <TaskModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        task={currentTask}
        onSave={handleSaveTask}
        categories={Object.keys(categoryConfig).map(key => ({
          label: categoryConfig[key as keyof typeof categoryConfig].label,
          value: key
        }))}
      />

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the task.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTask} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
