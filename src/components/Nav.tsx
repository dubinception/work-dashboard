import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeControls from './ThemeControls'

const navItems = [
  { to: '/',        label: 'Home',     icon: '⌂' },
  { to: '/email',   label: 'Email',    icon: '✉' },
  { to: '/calendar',label: 'Calendar', icon: '◫' },
  { to: '/tickets', label: 'Tickets',  icon: '⚙' },
  { to: '/tasks',   label: 'Tasks',    icon: '✓' },
  { to: '/claude',  label: 'Claude',   icon: '◈' },
]

export default function Nav() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 'var(--nav-height)',
        zIndex: 100,
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '8px',
      }}
    >
      {/* Logo */}
      <div style={{ marginRight: '16px', flexShrink: 0 }}>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          WORK
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: isActive ? 'var(--accent-1)' : 'var(--text-secondary)',
              background: isActive ? 'rgba(var(--accent-1), 0.1)' : 'transparent',
              border: isActive ? '1px solid var(--border-bright)' : '1px solid transparent',
              transition: 'all 200ms ease',
              position: 'relative',
            })}
          >
            {({ isActive }) => (
              <>
                <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, var(--glow-1), var(--glow-2))',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

      {/* Theme Controls */}
      <ThemeControls />
    </nav>
  )
}
