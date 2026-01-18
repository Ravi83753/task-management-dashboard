"use client"

import type React from "react"

import { useState } from "react"
import { GraduationCap, Code2, Briefcase, CheckCircle2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface RoleOption {
  id: string
  title: string
  description: string
  focus: string
  icon: React.ReactNode
}

const roles: RoleOption[] = [
  {
    id: "student",
    title: "Student",
    description: "Stay on top of assignments, exams, and group projects with smart reminders.",
    focus: "Academic Deadlines",
    icon: <GraduationCap className="h-10 w-10" />,
  },
  {
    id: "developer",
    title: "Developer",
    description: "Manage sprints, track bugs, and organize your development workflow efficiently.",
    focus: "Technical Sprints",
    icon: <Code2 className="h-10 w-10" />,
  },
  {
    id: "project-manager",
    title: "Project Manager",
    description: "Oversee team performance, monitor progress, and access detailed analytics.",
    focus: "High-level Analytics",
    icon: <Briefcase className="h-10 w-10" />,
  },
]

export default function OnboardingPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const handleFinishSetup = async () => {
    if (!selectedRole) return

    setIsSubmitting(true)

    // Simulate saving to database
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real app, you would save to the database here:
    // await saveUserRole(selectedRole)

    setIsSubmitting(false)
    setIsComplete(true)
  }

  if (isComplete) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground">You{"'"}re all set!</h1>
          <p className="text-muted-foreground">Redirecting to your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <Sparkles className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome! Let{"'"}s personalize your experience.
          </h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            Select your role to customize QuickTask for your workflow. You can change this later in settings.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={cn(
                "group relative flex flex-col items-center rounded-xl border-2 bg-card p-6 text-center transition-all duration-200 hover:border-primary/50 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                selectedRole === role.id
                  ? "border-primary bg-primary/5 shadow-lg ring-2 ring-primary/20"
                  : "border-border",
              )}
            >
              {/* Selected Indicator */}
              {selectedRole === role.id && (
                <div className="absolute right-3 top-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
              )}

              {/* Icon */}
              <div
                className={cn(
                  "mb-4 flex h-16 w-16 items-center justify-center rounded-xl transition-colors",
                  selectedRole === role.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
                )}
              >
                {role.icon}
              </div>

              {/* Title */}
              <h3 className="mb-1 text-lg font-semibold text-card-foreground">{role.title}</h3>

              {/* Focus Badge */}
              <span
                className={cn(
                  "mb-3 inline-flex rounded-full px-3 py-1 text-xs font-medium",
                  selectedRole === role.id ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground",
                )}
              >
                {role.focus}
              </span>

              {/* Description */}
              <p className="text-sm text-muted-foreground">{role.description}</p>
            </button>
          ))}
        </div>

        {/* Finish Button */}
        <div className="mt-8 flex justify-center">
          <Button
            size="lg"
            onClick={handleFinishSetup}
            disabled={!selectedRole || isSubmitting}
            className="min-w-[200px] transition-all duration-200"
          >
            {isSubmitting ? (
              <>
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </>
            ) : (
              "Finish Setup"
            )}
          </Button>
        </div>

        {/* Skip Link */}
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Not sure yet?{" "}
          <button className="font-medium text-primary underline-offset-4 hover:underline">Skip for now</button>
        </p>
      </div>
    </div>
  )
}
