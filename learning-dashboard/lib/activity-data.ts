import type { ActivityDay } from '@/types'

// Generate mock contribution graph data for the last 12 weeks
export function generateActivityData(): ActivityDay[] {
  const days: ActivityDay[] = []
  const now = new Date()

  for (let i = 83; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(now.getDate() - i)
    const dayOfWeek = date.getDay()

    // Simulate realistic study patterns (less on weekends)
    let count = 0
    const rand = Math.random()
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      count = rand < 0.3 ? Math.floor(Math.random() * 2) + 1 : 0
    } else {
      if (rand < 0.15) count = 0
      else if (rand < 0.35) count = 1
      else if (rand < 0.6) count = 2
      else if (rand < 0.8) count = 3
      else count = 4
    }

    days.push({
      date: date.toISOString().split('T')[0],
      count,
    })
  }
  return days
}

export const STREAK_DATA = {
  current: 12,
  longest: 31,
  thisWeek: 5,
}
