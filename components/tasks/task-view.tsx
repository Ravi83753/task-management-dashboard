"use client"

import { StudentTasks } from "./student-tasks"
import { DeveloperTasks } from "./developer-tasks"
import { PMTasks } from "./pm-tasks"

interface TaskViewProps {
  userRole: "student" | "developer" | "project-manager"
}

export function TaskView({ userRole }: TaskViewProps) {
  switch (userRole) {
    case "student":
      return <StudentTasks />
    case "developer":
      return <DeveloperTasks />
    case "project-manager":
      return <PMTasks />
    default:
      return <StudentTasks />
  }
}
