import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useThemeStore from '@/store/useThemeStore'
import themes from '@/themes/themes'

export default function ThemeControls() {
  const { themeId, colorMode, setTheme, toggleColorMode } = useThemeStore()
  const [open, setOpen] = useState(false)
  const current = themes.find((t) => t.id === themeId)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
      {/* Light / Dark toggle */}
      <button
        onClick={toggleColorMode}
        title={`Switch to ${colorMode === 'dark' ? 'light' : 'dark'} mode`}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          padding: '6px 10px',
          fontSize: '1rem',
          transition: 'all 200ms ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--border-bright)'
          e.currentTarget.style.color = 'var(--accent-1)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--border)'
          e.currentTarget.style.color = 'var(--text-secondary)'
        }}
      >
        {colorMode === 'dark' ? '☀' : '◑'}
      </button>

      {/* Theme picker */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '6px 12px',
            fontSize: '0.8rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 200ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-bright)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >
          <span>{current?.icon}</span>
          <span>{current?.name}</span>
          <span style={{ fontSize: '0.6rem', opacity: 0.6 }}>▼</span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '8px',
                minWidth: '180px',
                boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
                zIndex: 200,
              }}
            >
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setTheme(t.id); setOpen(false) }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: t.id === themeId ? 'var(--bg-card)' : 'transparent',
                    color: t.id === themeId ? 'var(--accent-1)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: t.id === themeId ? 600 : 400,
                    textAlign: 'left',
                    transition: 'all 150ms ease',
                  }}
                  onMouseEnter={(e) => {
                    if (t.id !== themeId) {
                      e.currentTarget.style.background = 'var(--bg-card)'
                      e.currentTarget.style.color = 'var(--text-primary)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (t.id !== themeId) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = 'var(--text-secondary)'
                    }
                  }}
                >
                  <span style={{ fontSize: '1.1rem' }}>{t.icon}</span>
                  <div>
                    <div>{t.name}</div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>{t.description}</div>
                  </div>
                  {t.id === themeId && (
                    <span style={{ marginLeft: 'auto', color: 'var(--accent-1)' }}>✓</span>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
