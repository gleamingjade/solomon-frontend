import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark'

interface UiState {
  theme: Theme
  toggleTheme: () => void
  sidebarOpen: boolean
  toggleSidebar: () => void
  closeSidebar: () => void
}

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: getSystemTheme(),
      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
      sidebarOpen: false,
      toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
      closeSidebar: () => set({ sidebarOpen: false }),
    }),
    {
      name: 'solomon-ui',
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
)

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

applyTheme(useUiStore.getState().theme)
useUiStore.subscribe((state) => applyTheme(state.theme))
