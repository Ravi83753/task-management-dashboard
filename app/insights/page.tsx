"use client"

import { useState, useEffect } from "react"
import useSWR from "swr"
import { GlassmorphicCard } from "@/components/insights/glassmorphic-card"
import { CompletionTrendsChart } from "@/components/insights/completion-trends-chart"
import { StatsCards } from "@/components/insights/stats-cards"
import { ProductivityMetrics } from "@/components/insights/productivity-metrics"
import {
  LayoutDashboard,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  RefreshCw,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const navItems = [
  { id: "insights", label: "Insights", icon: Sparkles },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
]

export default function AdvancedInsightsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeTab, setActiveTab] = useState("insights")

  // Force dark mode for glassmorphism aesthetic
  useEffect(() => {
    document.documentElement.classList.add("dark")
  }, [])

  const { data: userStats, isLoading: statsLoading, mutate: refreshStats } = useSWR("/api/user-stats", fetcher)

  const {
    data: productivityData,
    isLoading: productivityLoading,
    mutate: refreshProductivity,
  } = useSWR("/api/productivity-analysis", fetcher)

  const handleRefresh = () => {
    refreshStats()
    refreshProductivity()
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "relative z-20 h-screen flex flex-col border-r border-slate-800/50 transition-all duration-300",
          "bg-slate-900/50 backdrop-blur-xl",
          sidebarCollapsed ? "w-16" : "w-64",
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">QT</span>
              </div>
              <span className="font-semibold text-lg">QuickTask</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
          >
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                activeTab === item.id
                  ? "bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border border-indigo-500/30"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200",
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {!sidebarCollapsed && (
          <div className="p-4 border-t border-slate-800/50">
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-slate-200">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-100">Advanced Insights</h1>
              <p className="text-slate-400 mt-1">Deep dive into your productivity patterns</p>
            </div>
            <Button
              onClick={handleRefresh}
              disabled={statsLoading || productivityLoading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
            >
              <RefreshCw className={cn("h-4 w-4", (statsLoading || productivityLoading) && "animate-spin")} />
              Refresh Data
            </Button>
          </div>

          {/* Productivity Metrics Row */}
          <ProductivityMetrics data={productivityData} loading={productivityLoading} />

          {/* Completion Trends Chart */}
          <CompletionTrendsChart data={productivityData?.completionTrends || []} />

          {/* User Statistics Section */}
          <div>
            <h2 className="text-xl font-semibold text-slate-100 mb-4">User Statistics</h2>
            <StatsCards stats={userStats} loading={statsLoading} />
          </div>

          {/* Summary Card */}
          <GlassmorphicCard className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30">
                  <Sparkles className="h-6 w-6 text-indigo-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">30-Day Summary</h3>
                  <p className="text-sm text-slate-400">
                    {productivityData ? (
                      <>
                        You completed{" "}
                        <span className="text-indigo-400 font-medium">{productivityData.totalCompleted}</span> tasks out
                        of <span className="text-purple-400 font-medium">{productivityData.totalCreated}</span> created
                      </>
                    ) : (
                      "Loading summary..."
                    )}
                  </p>
                </div>
              </div>
              {productivityData && (
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-emerald-400">
                      +
                      {productivityData.totalCompleted - productivityData.totalCreated > 0
                        ? productivityData.totalCompleted - productivityData.totalCreated
                        : 0}
                    </p>
                    <p className="text-xs text-slate-400">Net Progress</p>
                  </div>
                  <div className="h-12 w-px bg-slate-700" />
                  <div className="text-center">
                    <p className="text-2xl font-bold text-indigo-400">{productivityData.productivityScore}%</p>
                    <p className="text-xs text-slate-400">Overall Score</p>
                  </div>
                </div>
              )}
            </div>
          </GlassmorphicCard>
        </div>
      </main>
    </div>
  )
}
