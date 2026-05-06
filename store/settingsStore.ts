import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Settings {
  theme: 'light' | 'dark' | 'system'
  language: string
  autoDelete: boolean
  compressionEnabled: boolean
  defaultFormat: string
  privacyMode: boolean
}

interface SettingsStore {
  settings: Settings
  updateSettings: (newSettings: Partial<Settings>) => void
  resetSettings: () => void
}

const defaultSettings: Settings = {
  theme: 'system',
  language: 'en',
  autoDelete: true,
  compressionEnabled: true,
  defaultFormat: 'png',
  privacyMode: false,
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
      resetSettings: () => set({ settings: defaultSettings }),
    }),
    {
      name: 'settings-storage',
    }
  )
)
Missing Shared Components