import { NextResponse } from "next/server"

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getRandomFloat(min: number, max: number) {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10
}

export async function GET() {
  const today = new Date()

  // Generate 30 days of completion data
  const completionTrends = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() - (29 - i))
    const completed = getRandomInt(2, 12)
    const created = getRandomInt(3, 15)

    return {
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      completed,
      created,
      netProgress: completed - created,
    }
  })

  const totalCompleted = completionTrends.reduce((sum, d) => sum + d.completed, 0)
  const totalCreated = completionTrends.reduce((sum, d) => sum + d.created, 0)
  const productivityScore = Math.min(100, Math.round((totalCompleted / Math.max(totalCreated, 1)) * 100))

  const focusHoursThisWeek = Array.from({ length: 7 }, () => getRandomFloat(2, 8))
  const avgFocusTime = Math.round((focusHoursThisWeek.reduce((a, b) => a + b, 0) / 7) * 10) / 10

  return NextResponse.json({
    completionTrends,
    totalCompleted,
    totalCreated,
    productivityScore,
    averageFocusTime: avgFocusTime,
    completionRate: Math.round((totalCompleted / Math.max(totalCreated, 1)) * 100 * 10) / 10,
    mostProductiveHour: `${getRandomInt(9, 14)}:00`,
    focusHoursThisWeek,
  })
}
