import { useState, useEffect, type ReactNode } from 'react'
import { NavbarUser } from '../NavbarUser'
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
    return typeof window !== 'undefined' ? (localStorage.getItem('sbisif-theme') || 'light') : 'light'
  })
  const [textScale, setTextScaleState] = useState<string>(() => {
    return typeof window !== 'undefined' ? (localStorage.getItem('sbisif-text-scale') || '100') : '100'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('sbisif-theme', theme)
  }, [theme])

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
            <div className="theme-switcher" role="group" aria-label="Theme switcher">
              <button
                type="button"
                aria-label="Light mode"
                aria-pressed={theme === 'light'}
                title="Light mode"
                onClick={() => setThemeState('light')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              </button>
              <button
                type="button"
                aria-label="Dark mode"
                aria-pressed={theme === 'dark'}
                title="Dark mode"
                onClick={() => setThemeState('dark')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
              </button>
              <button
                type="button"
                aria-label="System theme"
                aria-pressed={theme === 'system'}
                title="System theme"
                onClick={() => setThemeState('system')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>
              </button>
            </div>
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

