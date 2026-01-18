"use client"

import { useState, useEffect } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { StudentDashboard } from "@/components/student-dashboard"
import { DeveloperDashboard } from "@/components/developer-dashboard"
import { PMDashboard } from "@/components/pm-dashboard"
import { TaskView } from "@/components/tasks/task-view"
import { cn } from "@/lib/utils"
import { Menu, Moon, Sun, Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface RoleDashboardProps {
  userRole: "student" | "developer" | "project-manager"
}

export function RoleDashboard({ userRole }: RoleDashboardProps) {
  const [activeTab, setActiveTab] = useState("tasks")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const renderDashboardContent = () => {
    if (activeTab === "tasks") {
      return <TaskView userRole={userRole} />
    }

    if (activeTab === "analytics") {
      switch (userRole) {
        case "student":
          return <StudentDashboard />
        case "developer":
          return <DeveloperDashboard />
        case "project-manager":
          return <PMDashboard />
        default:
          return <StudentDashboard />
      }
    }

    // Settings placeholder
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">Settings page coming soon...</div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 lg:static lg:z-0 transition-transform duration-300",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <DashboardSidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab)
            setMobileMenuOpen(false)
          }}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          userRole={userRole}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="hidden sm:flex items-center gap-2 bg-muted rounded-lg px-3 py-1.5">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search tasks..."
                className="border-0 bg-transparent h-8 w-48 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/professional-avatar.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">{renderDashboardContent()}</div>
        </main>
      </div>
    </div>
  )
}
