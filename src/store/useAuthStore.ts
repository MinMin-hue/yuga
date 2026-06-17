import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultUser } from '@/data/users'
import type { User, LanguageCode, Level } from '@/types'

interface AuthState {
  user: User | null
  isAuthed: boolean
  login: (email: string, name?: string) => void
  logout: () => void
  register: (name: string, email: string) => void
  updateLanguage: (lang: LanguageCode, level: Level) => void
  incrementStreak: () => void
  addMinutes: (m: number) => void
  addVocab: (n: number) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthed: false,
      login: (email, name) =>
        set({
          isAuthed: true,
          user: {
            ...defaultUser,
            email,
            name: name || defaultUser.name,
            avatar: (name || defaultUser.name).slice(0, 2).toUpperCase(),
          },
        }),
      register: (name, email) =>
        set({
          isAuthed: true,
          user: {
            ...defaultUser,
            name,
            email,
            avatar: name.slice(0, 2).toUpperCase(),
            joinedAt: new Date().toISOString().slice(0, 10),
          },
        }),
      logout: () => set({ user: null, isAuthed: false }),
      updateLanguage: (lang, level) =>
        set((state) =>
          state.user
            ? { user: { ...state.user, targetLanguage: lang, level } }
            : {}
        ),
      incrementStreak: () =>
        set((state) =>
          state.user
            ? { user: { ...state.user, streak: state.user.streak + 1 } }
            : {}
        ),
      addMinutes: (m) =>
        set((state) =>
          state.user
            ? { user: { ...state.user, totalMinutes: state.user.totalMinutes + m } }
            : {}
        ),
      addVocab: (n) =>
        set((state) =>
          state.user
            ? { user: { ...state.user, vocabMastered: state.user.vocabMastered + n } }
            : {}
        ),
    }),
    { name: 'lingua-auth' }
  )
)
