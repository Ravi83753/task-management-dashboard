"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { TaskFilters, type Status, type Priority } from "./task-filters"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, ArrowUpDown, User, CheckCircle2, Clock, AlertCircle, Plus } from "lucide-react"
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
  assignee: string
  department: string
  dueDate: Date
}

const priorityColors = {
  low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  medium: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  high: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
}

const statusConfig = {
  todo: { label: "Todo", color: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400", icon: Clock },
  "in-progress": {
    label: "In Progress",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    icon: AlertCircle,
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    icon: CheckCircle2,
  },
}

// Sample data
const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Q4 Budget Review",
    assignee: "Sarah Chen",
    category: "finance",
    status: "in-progress",
    priority: "high",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    department: "Finance",
  },
  {
    id: "2",
    title: "New Feature Rollout Plan",
    assignee: "Mike Johnson",
    category: "engineering",
    status: "todo",
    priority: "high",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    department: "Engineering",
  },
  {
    id: "3",
    title: "Marketing Campaign Analysis",
    assignee: "Emily Davis",
    category: "marketing",
    status: "completed",
    priority: "medium",
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    department: "Marketing",
  },
  // ... more sample data
]

// Extended department config for Category usage
const departmentConfig = [
  { label: "Finance", value: "finance" },
  { label: "Engineering", value: "engineering" },
  { label: "Marketing", value: "marketing" },
  { label: "Sales", value: "sales" },
  { label: "HR", value: "hr" },
  { label: "Product", value: "product" }
]

type SortBy = "dueDate" | "priority" | "status" | "assignee"

export function PMTasks() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilters, setStatusFilters] = useState<Status[]>([])
  const [priorityFilters, setPriorityFilters] = useState<Priority[]>([])
  const [sortBy, setSortBy] = useState<SortBy>("priority")
  const [sortAsc, setSortAsc] = useState(true)
  const [selectedTasks, setSelectedTasks] = useState<string[]>([])

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentTask, setCurrentTask] = useState<Task | null>(null)

  // Delete Dialog State
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null)

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.department.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilters.length === 0 || statusFilters.includes(task.status)
      const matchesPriority = priorityFilters.length === 0 || priorityFilters.includes(task.priority)
      return matchesSearch && matchesStatus && matchesPriority
    })

    filtered.sort((a, b) => {
      let comparison = 0
      if (sortBy === "dueDate") {
        comparison = a.dueDate.getTime() - b.dueDate.getTime()
      } else if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority]
      } else if (sortBy === "status") {
        const statusOrder = { todo: 0, "in-progress": 1, completed: 2 }
        comparison = statusOrder[a.status] - statusOrder[b.status]
      } else if (sortBy === "assignee") {
        comparison = a.assignee.localeCompare(b.assignee)
      }
      return sortAsc ? comparison : -comparison
    })

    return filtered
  }, [tasks, searchQuery, statusFilters, priorityFilters, sortBy, sortAsc])

  const toggleSort = (column: SortBy) => {
    if (sortBy === column) {
      setSortAsc(!sortAsc)
    } else {
      setSortBy(column)
      setSortAsc(true)
    }
  }

  const toggleSelectAll = () => {
    if (selectedTasks.length === filteredAndSortedTasks.length) {
      setSelectedTasks([])
    } else {
      setSelectedTasks(filteredAndSortedTasks.map((t) => t.id))
    }
  }

  const toggleSelectTask = (taskId: string) => {
    if (selectedTasks.includes(taskId)) {
      setSelectedTasks(selectedTasks.filter((id) => id !== taskId))
    } else {
      setSelectedTasks([...selectedTasks, taskId])
    }
  }

  const bulkUpdateStatus = (newStatus: Status) => {
    setTasks(tasks.map((task) => (selectedTasks.includes(task.id) ? { ...task, status: newStatus } : task)))
    setSelectedTasks([])
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  const handleSaveTask = (taskData: TaskData) => {
    if (currentTask) {
      // Update
      setTasks(tasks.map(t => t.id === currentTask.id ? {
        ...t,
        ...taskData,
        dueDate: new Date(taskData.dueDate!),
        department: departmentConfig.find(d => d.value === taskData.category)?.label || "Other"
      } : t))
    } else {
      // Create
      const newTask: Task = {
        ...taskData,
        id: Math.random().toString(36).substr(2, 9),
        dueDate: new Date(taskData.dueDate!),
        department: departmentConfig.find(d => d.value === taskData.category)?.label || "Other",
        assignee: "Unassigned" // Default assignee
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
    // Map department back to category value for modal
    const categoryValue = departmentConfig.find(d => d.label === task.department)?.value || "finance";
    setCurrentTask({ ...task, category: categoryValue })
    setIsModalOpen(true)
  }

  // Statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    highPriority: tasks.filter((t) => t.priority === "high" && t.status !== "completed").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Team Tasks</h2>
          <p className="text-muted-foreground">Manage and track team-wide tasks and assignments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => { setCurrentTask(null); setIsModalOpen(true); }} className="gap-2">
            <Plus className="h-4 w-4" /> Add Task
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Tasks</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">In Progress</p>
          <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">High Priority</p>
          <p className="text-2xl font-bold text-red-600">{stats.highPriority}</p>
        </Card>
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

      {/* Bulk Actions */}
      {selectedTasks.length > 0 && (
        <Card className="p-3 bg-primary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">
              {selectedTasks.length} task{selectedTasks.length > 1 ? "s" : ""} selected
            </p>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => bulkUpdateStatus("todo")}>
                Mark as Todo
              </Button>
              <Button size="sm" variant="outline" onClick={() => bulkUpdateStatus("in-progress")}>
                Mark In Progress
              </Button>
              <Button size="sm" onClick={() => bulkUpdateStatus("completed")}>
                Mark Complete
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Table View */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={
                      selectedTasks.length === filteredAndSortedTasks.length && filteredAndSortedTasks.length > 0
                    }
                    onCheckedChange={toggleSelectAll}
                  />
                </TableHead>
                <TableHead>Task</TableHead>
                <TableHead>
                  <Button variant="ghost" size="sm" className="gap-1 -ml-3" onClick={() => toggleSort("assignee")}>
                    Assignee
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" size="sm" className="gap-1 -ml-3" onClick={() => toggleSort("status")}>
                    Status
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" size="sm" className="gap-1 -ml-3" onClick={() => toggleSort("priority")}>
                    Priority
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" size="sm" className="gap-1 -ml-3" onClick={() => toggleSort("dueDate")}>
                    Due Date
                    <ArrowUpDown className="h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedTasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No tasks match your filters
                  </TableCell>
                </TableRow>
              ) : (
                filteredAndSortedTasks.map((task) => {
                  const statusConf = statusConfig[task.status]
                  const StatusIcon = statusConf.icon
                  return (
                    <TableRow key={task.id} className={cn(task.status === "completed" && "opacity-60")}>
                      <TableCell>
                        <Checkbox
                          checked={selectedTasks.includes(task.id)}
                          onCheckedChange={() => toggleSelectTask(task.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className={cn("font-medium", task.status === "completed" && "line-through")}>
                            {task.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{task.department}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-3 w-3 text-primary" />
                          </div>
                          <span className="text-sm">{task.assignee}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn("gap-1", statusConf.color)}>
                          <StatusIcon className="h-3 w-3" />
                          {statusConf.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={priorityColors[task.priority]}>{task.priority}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{formatDate(task.dueDate)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => { }}>View Details</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditModal(task)}>Edit Task</DropdownMenuItem>
                            <DropdownMenuItem>Reassign</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => { setTaskToDelete(task.id); setIsDeleteDialogOpen(true); }}>Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <TaskModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        task={currentTask}
        onSave={handleSaveTask}
        categories={departmentConfig}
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
