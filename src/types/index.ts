export type LanguageCode = 'en' | 'jp' | 'kr'

export type Level =
  | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  | 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
  | 'TOPIK1' | 'TOPIK2' | 'TOPIK3' | 'TOPIK4' | 'TOPIK5' | 'TOPIK6'

export type ModuleType = 'vocab' | 'grammar' | 'speaking' | 'listening'

export interface Chapter {
  id: string
  title: string
  duration: number
  status: 'completed' | 'current' | 'locked'
  wordCount: number
  preview: string
}

export interface Course {
  id: string
  language: LanguageCode
  level: Level
  title: string
  subtitle: string
  description: string
  coverColor: string
  accent: string
  duration: number
  learners: number
  rating: number
  reviews: number
  modules: ModuleType[]
  chapters: Chapter[]
  instructor: {
    name: string
    title: string
    avatar: string
    bio: string
  }
  objectives: string[]
  tags: string[]
  featured?: boolean
}

export interface VocabCard {
  id: string
  word: string
  reading?: string
  romaji?: string
  translation: string
  example: string
  exampleTranslation: string
  mnemonic: string
  tags: string[]
}

export interface GrammarQuestion {
  id: string
  language: LanguageCode
  prompt: string
  options: string[]
  answer: number
  explanation: string
  hint: string
}

export interface CommunityPost {
  id: string
  author: { name: string; avatar: string; level: string }
  language: LanguageCode | 'all'
  title: string
  excerpt: string
  body: string
  tags: string[]
  likes: number
  replies: number
  createdAt: string
  pinned?: boolean
}

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'

export interface Achievement {
  id: string
  title: string
  description: string
  glyph: string
  rarity: Rarity
  unlocked: boolean
  progress: number
  category: 'streak' | 'vocab' | 'speaking' | 'community' | 'milestone'
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  joinedAt: string
  streak: number
  totalMinutes: number
  vocabMastered: number
  abilities: {
    listening: number
    speaking: number
    reading: number
    writing: number
    grammar: number
    vocab: number
  }
  targetLanguage: LanguageCode
  level: Level
}

export interface CalendarDay {
  date: string
  intensity: 0 | 1 | 2 | 3 | 4
  minutes: number
}
