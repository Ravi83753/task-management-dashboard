import { NextResponse } from "next/server"

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export async function GET() {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  // Calculate peak productivity day
  const dailyCompletions: Record<string, number> = {}
  days.forEach((day) => {
    dailyCompletions[day] = getRandomInt(5, 25)
  })

  const peakDay = Object.entries(dailyCompletions).reduce((a, b) => (a[1] > b[1] ? a : b))[0]

  // Priority distribution
  const priorityDistribution = {
    high: getRandomInt(15, 30),
    medium: getRandomInt(30, 50),
    low: getRandomInt(20, 35),
  }

  // Weekly tasks
  const weeklyTasks = Array.from({ length: 4 }, () => getRandomInt(15, 40))
  const avgTasksPerWeek = Math.round((weeklyTasks.reduce((a, b) => a + b, 0) / 4) * 10) / 10

  return NextResponse.json({
    peakProductivityDay: peakDay,
    peakDayTasks: dailyCompletions[peakDay],
    averageTasksPerWeek: avgTasksPerWeek,
    priorityDistribution,
    totalTasksCompleted: weeklyTasks.reduce((a, b) => a + b, 0),
    currentStreak: getRandomInt(3, 14),
    weeklyTrend: weeklyTasks,
  })
}
