import type { User, CalendarDay } from '@/types'

export const defaultUser: User = {
  id: 'u-001',
  name: '林 一帆',
  email: '[email protected]',
  avatar: 'LF',
  joinedAt: '2026-01-12',
  streak: 23,
  totalMinutes: 1840,
  vocabMastered: 612,
  abilities: {
    listening: 72,
    speaking: 58,
    reading: 81,
    writing: 64,
    grammar: 70,
    vocab: 76,
  },
  targetLanguage: 'jp',
  level: 'N4',
}

export const calendarData: CalendarDay[] = (() => {
  const data: CalendarDay[] = []
  const today = new Date('2026-06-17')
  for (let i = 119; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const weekday = d.getDay()
    const isWeekend = weekday === 0 || weekday === 6
    const seed = (d.getDate() * 13 + d.getMonth() * 7) % 100
    let intensity: 0 | 1 | 2 | 3 | 4 = 0
    if (seed < 18) intensity = 1
    else if (seed < 38) intensity = 2
    else if (seed < 58) intensity = 3
    else if (seed < 80) intensity = 4
    if (isWeekend && seed > 60) {
      const reduced = Math.max(0, intensity - 1) as 0 | 1 | 2 | 3
      intensity = reduced
    }
    if (i < 24) {
      const boosted = Math.min(4, intensity + 1) as 0 | 1 | 2 | 3 | 4
      intensity = boosted
    }
    data.push({
      date: d.toISOString().slice(0, 10),
      intensity,
      minutes: intensity * 18,
    })
  }
  return data
})()
