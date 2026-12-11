import { useEffect, useState } from 'react'

const THEMES = [
  { id: 'aurora', label: 'Aurora', swatch: 'linear-gradient(135deg, #7c5cff, #00d4ff)' },
  { id: 'daylight', label: 'Daylight', swatch: 'linear-gradient(135deg, #f6f4ef 50%, #4f46e5 50%)' },
]

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'aurora')

  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.theme === theme) return
    root.classList.add('theme-switching')
    root.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* private mode */ }
    window.dispatchEvent(new Event('themechange'))
    const t = setTimeout(() => root.classList.remove('theme-switching'), 500)
    return () => clearTimeout(t)
  }, [theme])

  return (
    <div className="theme-switch" role="radiogroup" aria-label="Colour theme">
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          aria-label={`${t.label} theme`}
          title={t.label}
          className={`theme-switch__dot ${theme === t.id ? 'is-on' : ''}`}
          style={{ background: t.swatch }}
          onClick={() => setTheme(t.id)}
        />
      ))}
    </div>
  )
}
