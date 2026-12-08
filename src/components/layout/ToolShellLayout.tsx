import { useState, useEffect, type ReactNode } from 'react'
import { NavbarUser } from '../NavbarUser'
import { Sun, Moon } from 'lucide-react'
import './ToolShellLayout.css'

interface ToolShellLayoutProps {
  title: string
  children: ReactNode
}

export function ToolShellLayout({
  title,
  children,
}: ToolShellLayoutProps) {
  const [theme, setThemeState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('sbisif-theme')
      if (stored === 'dark' || stored === 'light') return stored
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'dark'
  })
  const [textScale, setTextScaleState] = useState<string>(() => {
    return typeof window !== 'undefined' ? (localStorage.getItem('sbisif-text-scale') || '100') : '100'
  })

  useEffect(() => {
    const root = document.documentElement
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = (t: string) => {
      if (t === 'dark') {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }

    const stored = localStorage.getItem('sbisif-theme')
    if (stored === 'dark' || stored === 'light') {
      applyTheme(stored)
    } else {
      applyTheme(mediaQuery.matches ? 'dark' : 'light')
    }

    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('sbisif-theme')) {
        applyTheme(e.matches ? 'dark' : 'light')
      }
    }
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      localStorage.setItem('sbisif-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('sbisif-theme', 'light')
    }
  }, [theme])

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  useEffect(() => {
    const root = document.documentElement
    if (textScale === '112') {
      root.style.setProperty('--font-scale', '1.12')
      root.classList.add('text-scale-112')
    } else {
      root.style.setProperty('--font-scale', '1')
      root.classList.remove('text-scale-112')
    }
    localStorage.setItem('sbisif-text-scale', textScale)
  }, [textScale])

  return (
    <div className="tool-shell">
      <div className="tool-shell-accent" aria-hidden="true" />
      <header className="tool-shell-header">
        <div className="tool-shell-container tool-shell-header-inner">
          <div className="tool-shell-header-brand">
            <a className="tool-shell-logo" href="../" title="Back to Applications" aria-label="Back to Applications">
              <img src="./sbisif-logo.png" alt="Applications Home" width="40" height="40" />
            </a>
            <span className="tool-shell-divider" aria-hidden="true" />
            <span className="tool-shell-title">{title}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="tool-shell-privacy" title="Documents are processed locally in your browser.">
              <span aria-hidden="true" />
              100% Browser-Private · Zero Server
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="theme-toggle-btn"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              className="text-scale-btn"
              aria-label="Toggle larger text"
              aria-pressed={textScale === '112'}
              title="Toggle text size (100% vs 112%)"
              onClick={() => setTextScaleState(textScale === '112' ? '100' : '112')}
            >
              Aa
            </button>
            <NavbarUser />
          </div>
        </div>
      </header>
      <main className="tool-shell-main" id="main-content">
        <div className="tool-shell-container">{children}</div>
      </main>
      <footer className="tool-shell-footer">
        <div className="tool-shell-container">
          <span>© {new Date().getFullYear()} Compliance Guard</span>
        </div>
      </footer>
    </div>
  )
}


