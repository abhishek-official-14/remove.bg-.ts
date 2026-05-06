import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, UserSettings } from '@/types/user'

interface UserStore {
  user: User | null
  isLoading: boolean
  setUser: (user: User | null) => void
  updateCredits: (credits: number) => void
  updateSettings: (settings: Partial<UserSettings>) => void
  setIsLoading: (isLoading: boolean) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      setUser: (user) => set({ user }),
      updateCredits: (credits) =>
        set((state) => ({
          user: state.user ? { ...state.user, credits } : null,
        })),
      updateSettings: (settings) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, settings: { ...state.user.settings, ...settings } }
            : null,
        })),
      setIsLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'user-storage',
    }
  )
)