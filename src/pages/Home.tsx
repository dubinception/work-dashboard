import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
}

const stagger = {
  show: { transition: { staggerChildren: 0.08 } },
}

function StatCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className="glass-card"
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}
    >
      <span className="section-title">{label}</span>
      <span style={{ fontSize: '2rem', fontWeight: 700, color, fontFamily: "'Space Grotesk', sans-serif" }}>
        {value}
      </span>
      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sub}</span>
    </motion.div>
  )
}

function PlaceholderList({ title, items }: { title: string; items: string[] }) {
  return (
    <motion.div variants={fadeUp} className="glass-card" style={{ padding: '20px' }}>
      <p className="section-title">{title}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map((item, i) => (
          <div
            key={i}
            className="shimmer"
            style={{
              height: '36px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              paddingLeft: '12px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Home() {
  return (
    <div className="page-layout">
      <div className="page-content">
        <motion.div variants={stagger} initial="hidden" animate="show">

          {/* Header */}
          <motion.div variants={fadeUp} style={{ marginBottom: '28px' }}>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.75rem',
                fontWeight: 700,
                marginBottom: '4px',
              }}
              className="gradient-text"
            >
              Good morning
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>

          {/* Stat row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            <StatCard label="Unread Email"   value="—"  sub="Connect Gmail to load"    color="var(--accent-1)" />
            <StatCard label="Today's Events" value="—"  sub="Connect Calendar to load" color="var(--accent-2)" />
            <StatCard label="Open Tickets"   value="—"  sub="Connect KACE to load"     color="var(--tier-2)"   />
            <StatCard label="Open Tasks"     value="0"  sub="No tasks yet"             color="var(--success)"  />
          </div>

          {/* Main grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            <PlaceholderList
              title="Today's Agenda"
              items={['Connect Google Calendar to see events', '', '']}
            />
            <PlaceholderList
              title="Priority Inbox"
              items={['Connect Gmail to see emails', '', '']}
            />
            <PlaceholderList
              title="Active Tickets"
              items={['Connect KACE SMA to see tickets', '', '']}
            />
          </div>

          {/* Claude quick-ask */}
          <motion.div
            variants={fadeUp}
            className="glass-card border-gradient"
            style={{ padding: '20px' }}
          >
            <p className="section-title">Claude · Quick Ask</p>
            <div
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
                marginTop: '8px',
              }}
            >
              <input
                type="text"
                placeholder="Ask anything about your day… (coming in Phase 4)"
                disabled
                style={{
                  flex: 1,
                  background: 'var(--bg-base)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit',
                  cursor: 'not-allowed',
                }}
              />
              <button
                disabled
                style={{
                  background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                  padding: '10px 20px',
                  fontWeight: 600,
                  cursor: 'not-allowed',
                  opacity: 0.5,
                  fontSize: '0.875rem',
                }}
              >
                Ask
              </button>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  )
}
