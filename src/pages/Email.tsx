import { motion } from 'framer-motion'

const tiers = [
  { label: 'Tier 1 — Critical',   color: 'var(--tier-1)', desc: 'Boss, flagged, starred' },
  { label: 'Tier 2 — Important',  color: 'var(--tier-2)', desc: 'Event threads, ticket updates' },
  { label: 'Tier 3 — Unread',     color: 'var(--tier-3)', desc: 'Everything else unread' },
  { label: 'Normal',              color: 'var(--text-muted)', desc: 'Read mail' },
]

export default function Email() {
  return (
    <div className="page-layout">
      <div className="page-content">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700 }}>
              Email
            </h1>
            <span
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '4px 14px',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              Gmail not connected
            </span>
          </div>

          {/* Priority tier legend */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {tiers.map((t) => (
              <div
                key={t.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '8px 14px',
                  fontSize: '0.8rem',
                }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, color: t.color }}>{t.label}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder email list */}
          <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px', opacity: 0.3 }}>✉</div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 500 }}>
              Gmail not connected yet
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Google OAuth integration coming in Phase 2
            </p>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
