export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatNumber(n: number): string {
  if (n >= 10000) {
    return (n / 10000).toFixed(1).replace(/\.0$/, '') + 'w'
  }
  if (n >= 1000) {
    return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  }
  return String(n)
}

export function formatMinutes(m: number): string {
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  const min = m % 60
  return min === 0 ? `${h}h` : `${h}h ${min}m`
}

export function relativeTime(date: string): string {
  const d = new Date(date)
  const now = new Date('2026-06-17')
  const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
  if (diff <= 0) return '今天'
  if (diff === 1) return '昨天'
  if (diff < 7) return `${diff} 天前`
  if (diff < 30) return `${Math.floor(diff / 7)} 周前`
  return d.toISOString().slice(0, 10)
}

export function languageName(code: string): string {
  return { en: 'English', jp: '日本語', kr: '한국어' }[code] || code
}

export function levelSystem(code: 'en' | 'jp' | 'kr'): string {
  return { en: 'CEFR', jp: 'JLPT', kr: 'TOPIK' }[code]
}

export const languageAccent: Record<'en' | 'jp' | 'kr', { color: string; deep: string; glyph: string }> = {
  en: { color: '#2E4A6B', deep: '#1F3550', glyph: 'Aa' },
  jp: { color: '#B83A4B', deep: '#7A1F2D', glyph: 'あ' },
  kr: { color: '#B88A4B', deep: '#7A5526', glyph: '한' },
}
