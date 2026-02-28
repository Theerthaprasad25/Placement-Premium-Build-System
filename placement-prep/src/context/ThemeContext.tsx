import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

const TEMPLATE_KEY = 'resumeBuilderTemplate'
const COLOR_KEY = 'resumeBuilderColor'

export type TemplateId = 'classic' | 'modern' | 'minimal'

export type ColorThemeId = 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal'

const COLOR_THEMES: Record<ColorThemeId, string> = {
  teal: 'hsl(168, 60%, 40%)',
  navy: 'hsl(220, 60%, 35%)',
  burgundy: 'hsl(345, 60%, 35%)',
  forest: 'hsl(150, 50%, 30%)',
  charcoal: 'hsl(0, 0%, 25%)',
}

type ThemeContextValue = {
  template: TemplateId
  setTemplate: (t: TemplateId) => void
  color: ColorThemeId
  accentColor: string
  setColor: (c: ColorThemeId) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [template, setTemplateState] = useState<TemplateId>(() => {
    try {
      const s = localStorage.getItem(TEMPLATE_KEY)
      if (s === 'classic' || s === 'modern' || s === 'minimal') return s
    } catch {
      // ignore
    }
    return 'classic'
  })

  const [color, setColorState] = useState<ColorThemeId>(() => {
    try {
      const s = localStorage.getItem(COLOR_KEY)
      if (s && s in COLOR_THEMES) return s as ColorThemeId
    } catch {
      // ignore
    }
    return 'teal'
  })

  const setTemplate = (t: TemplateId) => {
    setTemplateState(t)
    try {
      localStorage.setItem(TEMPLATE_KEY, t)
    } catch {
      // ignore
    }
  }

  const setColor = (c: ColorThemeId) => {
    setColorState(c)
    try {
      localStorage.setItem(COLOR_KEY, c)
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    try {
      localStorage.setItem(TEMPLATE_KEY, template)
      localStorage.setItem(COLOR_KEY, color)
    } catch {
      // ignore
    }
  }, [template, color])

  const accentColor = COLOR_THEMES[color]

  return (
    <ThemeContext.Provider value={{ template, setTemplate, color, accentColor, setColor }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
