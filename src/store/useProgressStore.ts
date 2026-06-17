import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProgressState {
  completedChapters: string[]
  completedModules: string[]  // courseId:chapterId:moduleType
  studyMinutes: number
  setChapterComplete: (id: string) => void
  setModuleComplete: (id: string) => void
  addMinutes: (m: number) => void
  getCourseProgress: (courseId: string, chapterIds: string[]) => number
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completedChapters: [],
      completedModules: [],
      studyMinutes: 0,
      setChapterComplete: (id) =>
        set((state) => ({
          completedChapters: state.completedChapters.includes(id)
            ? state.completedChapters
            : [...state.completedChapters, id],
        })),
      setModuleComplete: (id) =>
        set((state) => ({
          completedModules: state.completedModules.includes(id)
            ? state.completedModules
            : [...state.completedModules, id],
        })),
      addMinutes: (m) => set((state) => ({ studyMinutes: state.studyMinutes + m })),
      getCourseProgress: (courseId, chapterIds) => {
        const completed = get().completedChapters
        const count = chapterIds.filter((id) => completed.includes(`${courseId}:${id}`)).length
        return chapterIds.length ? Math.round((count / chapterIds.length) * 100) : 0
      },
    }),
    { name: 'lingua-progress' }
  )
)
