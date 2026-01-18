"use client"

import type React from "react"

import { useState } from "react"
import { RoleDashboard } from "@/components/role-dashboard"
import { Button } from "@/components/ui/button"
import { GraduationCap, Code, Briefcase } from "lucide-react"

type UserRole = "student" | "developer" | "project-manager"

const roles: { id: UserRole; label: string; icon: React.ReactNode }[] = [
  { id: "student", label: "Student", icon: <GraduationCap className="h-4 w-4" /> },
  { id: "developer", label: "Developer", icon: <Code className="h-4 w-4" /> },
  { id: "project-manager", label: "Project Manager", icon: <Briefcase className="h-4 w-4" /> },
]

export default function DashboardPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("student")

  return (
    <div className="h-screen flex flex-col">
      {/* Role Switcher */}
      <div className="bg-muted/50 border-b border-border px-4 py-2 flex items-center justify-center gap-2">
        <span className="text-sm text-muted-foreground mr-2">View as:</span>
        {roles.map((role) => (
          <Button
            key={role.id}
            variant={selectedRole === role.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedRole(role.id)}
            className="gap-2"
          >
            {role.icon}
            {role.label}
          </Button>
        ))}
      </div>

      {/* Dashboard */}
      <div className="flex-1 overflow-hidden">
        <RoleDashboard userRole={selectedRole} />
      </div>
    </div>
  )
}
