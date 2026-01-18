"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { TopNavbar } from "@/components/top-navbar"
import { KpiCards } from "@/components/kpi-cards"
import { PriorityChart } from "@/components/priority-chart"
import { ProductivityChart } from "@/components/productivity-chart"
import { RecentTasks } from "@/components/recent-tasks"
import { cn } from "@/lib/utils"
import { StudentTasks } from "@/components/tasks/student-tasks"
import { DeveloperTasks } from "@/components/tasks/developer-tasks"
import { PMTasks } from "@/components/tasks/pm-tasks"

export default function TaskDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userRole, setUserRole] = useState<"student" | "developer" | "project-manager">("project-manager")

  const router = useRouter() // Requires next/navigation import

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/register") // User requested "signup page first"
    } else {
      // Optional: Verify token existence/validity via API? 
      // For now, if "Failed to fetch" occurs during usage, we might want to handle it there.
      // But if the user is stuck on dashboard with a fake token, we rely on them clicking logout 
      // or this check redirecting if we added a validation call. 
    }

    // Dark mode logic
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode, router])

  // Function to handle "View all" click from Recent Tasks
  const navigateToTasks = () => {
    setActiveTab("tasks")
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
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab)
            setMobileMenuOpen(false)
          }}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNavbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {activeTab === "dashboard" ? "Dashboard" : activeTab === "tasks" ? "Task Management" : "Analytics"}
                </h1>
                <p className="text-muted-foreground">
                  {activeTab === "dashboard" && "Welcome back! Here's your task overview."}
                  {activeTab === "tasks" && "Manage your tasks across different roles."}
                  {activeTab === "analytics" && "Detailed analysis of productivity and performance."}
                </p>
              </div>

              {activeTab === "tasks" && (
                <div className="flex items-center gap-2 bg-secondary/50 p-1 rounded-lg border border-border">
                  <span className="text-xs font-medium px-2 text-muted-foreground">View as:</span>
                  <select
                    className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value as any)}
                  >
                    <option value="student">Student</option>
                    <option value="developer">Developer</option>
                    <option value="project-manager">Project Manager</option>
                  </select>
                </div>
              )}
            </div>

            {/* Dashboard Content */}
            {activeTab === "dashboard" && (
              <>
                <KpiCards />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PriorityChart />
                  <ProductivityChart />
                </div>
                <RecentTasks onViewAll={navigateToTasks} />
              </>
            )}

            {/* Tasks Content */}
            {activeTab === "tasks" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {userRole === "student" && <StudentTasks />}
                {userRole === "developer" && <DeveloperTasks />}
                {userRole === "project-manager" && <PMTasks />}
              </div>
            )}

            {/* Analytics Content */}
            {activeTab === "analytics" && (
              <div className="grid grid-cols-1 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <ProductivityChart />
                <PriorityChart />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
