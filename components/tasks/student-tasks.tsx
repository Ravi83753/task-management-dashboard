"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { TaskFilters, type Status, type Priority } from "./task-filters"
import { BookOpen, FlaskConical, FileText, Calendar, ArrowUpDown, Clock, Plus, Pencil, Trash2 } from "lucide-react"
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
  dueDate: Date
}

const categoryConfig = {
  assignments: { label: "Assignments", icon: FileText, color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  exams: { label: "Exams", icon: BookOpen, color: "bg-red-500/10 text-red-600 dark:text-red-400" },
  research: { label: "Research", icon: FlaskConical, color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
}

const priorityColors = {
  low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  medium: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  high: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
}

const statusColors = {
  todo: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  "in-progress": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  completed: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
}

// Sample data
const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Calculus Assignment Ch. 5",
    category: "assignments",
    status: "todo",
    priority: "high",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    title: "Physics Lab Report",
    category: "assignments",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    title: "Midterm Exam - Chemistry",
    category: "exams",
    status: "todo",
    priority: "high",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    title: "Literature Review Draft",
    category: "research",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
  },
  {
    id: "5",
    title: "Programming Project",
    category: "assignments",
    status: "completed",
    priority: "high",
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "6",
    title: "Final Exam - Mathematics",
    category: "exams",
    status: "todo",
    priority: "high",
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
  },
  {
    id: "7",
    title: "Research Methodology Paper",
    category: "research",
    status: "todo",
    priority: "low",
    dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
  },
  {
    id: "8",
    title: "History Essay",
    category: "assignments",
    status: "completed",
    priority: "medium",
    dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
]

type SortBy = "dueDate" | "priority" | "status"

export function StudentTasks() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilters, setStatusFilters] = useState<Status[]>([])
  const [priorityFilters, setPriorityFilters] = useState<Priority[]>([])
  const [sortBy, setSortBy] = useState<SortBy>("dueDate")
  const [activeCategory, setActiveCategory] = useState<string>("all")

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentTask, setCurrentTask] = useState<Task | null>(null)

  // Delete Dialog State
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null)

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilters.length === 0 || statusFilters.includes(task.status)
      const matchesPriority = priorityFilters.length === 0 || priorityFilters.includes(task.priority)
      const matchesCategory = activeCategory === "all" || task.category === activeCategory
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory
    })

    filtered.sort((a, b) => {
      if (sortBy === "dueDate") {
        return a.dueDate.getTime() - b.dueDate.getTime()
      } else if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      } else {
        const statusOrder = { todo: 0, "in-progress": 1, completed: 2 }
        return statusOrder[a.status] - statusOrder[b.status]
      }
    })

    return filtered
  }, [tasks, searchQuery, statusFilters, priorityFilters, sortBy, activeCategory])

  const toggleTaskStatus = (taskId: string) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          const newStatus = task.status === "completed" ? "todo" : "completed"
          return { ...task, status: newStatus }
        }
        return task
      }),
    )
  }

  const formatDueDate = (date: Date) => {
    const now = new Date()
    const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays < 0) return "Overdue"
    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Tomorrow"
    return `${diffDays} days`
  }

  const isOverdue = (date: Date) => date.getTime() < Date.now()

  const handleSaveTask = (taskData: TaskData) => {
    if (currentTask) {
      // Update
      setTasks(tasks.map(t => t.id === currentTask.id ? { ...t, ...taskData, dueDate: new Date(taskData.dueDate!) } : t))
    } else {
      // Create
      const newTask: Task = {
        ...taskData,
        id: Math.random().toString(36).substr(2, 9),
        dueDate: new Date(taskData.dueDate!),
        category: taskData.category as any // Type assertion needed due to sample data strict typing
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
          <h2 className="text-2xl font-bold text-foreground">My Tasks</h2>
          <p className="text-muted-foreground">Manage your academic tasks and deadlines</p>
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
          variant={sortBy === "dueDate" ? "default" : "outline"}
          size="sm"
          onClick={() => setSortBy("dueDate")}
          className="gap-1"
        >
          <Calendar className="h-3.5 w-3.5" />
          Due Date
        </Button>
        <Button
          variant={sortBy === "priority" ? "default" : "outline"}
          size="sm"
          onClick={() => setSortBy("priority")}
          className="gap-1"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          Priority
        </Button>
      </div>


      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={activeCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveCategory("all")}
        >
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

      {/* Task Cards */}
      <div className="grid gap-3">
        {filteredAndSortedTasks.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No tasks match your filters</p>
            </CardContent>
          </Card>
        ) : (
          filteredAndSortedTasks.map((task) => {
            const catConfig = categoryConfig[task.category as keyof typeof categoryConfig]
            const CatIcon = catConfig.icon
            const overdue = isOverdue(task.dueDate) && task.status !== "completed"

            return (
              <Card
                key={task.id}
                className={cn("transition-all hover:shadow-md", task.status === "completed" && "opacity-60")}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <Checkbox
                    checked={task.status === "completed"}
                    onCheckedChange={() => toggleTaskStatus(task.id)}
                    className="h-5 w-5"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={cn(
                          "font-medium",
                          task.status === "completed" && "line-through text-muted-foreground",
                        )}
                      >
                        {task.title}
                      </span>
                      <Badge variant="outline" className={cn("text-xs", catConfig.color)}>
                        <CatIcon className="h-3 w-3 mr-1" />
                        {catConfig.label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-1.5 text-sm">
                      <span className={cn("flex items-center gap-1", overdue && "text-red-500 font-medium")}>
                        <Clock className="h-3.5 w-3.5" />
                        {formatDueDate(task.dueDate)}
                      </span>
                      <Badge className={cn("text-xs", priorityColors[task.priority])}>{task.priority}</Badge>
                      <Badge className={cn("text-xs", statusColors[task.status])}>
                        {task.status.replace("-", " ")}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEditModal(task)}>
                      <Pencil className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { setTaskToDelete(task.id); setIsDeleteDialogOpen(true); }}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>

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
