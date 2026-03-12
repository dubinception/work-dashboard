import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import themes, { type ThemeId, type ColorMode } from '@/themes/themes'

interface ThemeStore {
  themeId: ThemeId
  colorMode: ColorMode
  setTheme: (id: ThemeId) => void
  setColorMode: (mode: ColorMode) => void
  cycleTheme: () => void
  toggleColorMode: () => void
  applyTheme: () => void
}

const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      themeId: 'nebula',
      colorMode: 'dark',

      setTheme: (id) => {
        set({ themeId: id })
        get().applyTheme()
      },

      setColorMode: (mode) => {
        set({ colorMode: mode })
        get().applyTheme()
      },

      cycleTheme: () => {
        const ids: ThemeId[] = ['nebula', 'ember', 'arctic', 'matrix']
        const current = ids.indexOf(get().themeId)
        const next = ids[(current + 1) % ids.length]
        set({ themeId: next })
        get().applyTheme()
      },

      toggleColorMode: () => {
        const next = get().colorMode === 'dark' ? 'light' : 'dark'
        set({ colorMode: next })
        get().applyTheme()
      },

      applyTheme: () => {
        const { themeId, colorMode } = get()
        const theme = themes.find((t) => t.id === themeId)
        if (!theme) return

        const root = document.documentElement
        const vars = { ...theme.vars, ...(colorMode === 'light' ? theme.lightVars ?? {} : {}) }

        Object.entries(vars).forEach(([key, value]) => {
          root.style.setProperty(key, value)
        })

        if (colorMode === 'dark') {
          root.classList.add('dark')
        } else {
          root.classList.remove('dark')
        }

        root.setAttribute('data-theme', themeId)
      },
    }),
    { name: 'work-dashboard-theme' }
  )
)

export default useThemeStore
