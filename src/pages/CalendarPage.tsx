import { motion } from 'framer-motion'

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function CalendarPage() {
  const today = new Date()
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay()
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  )

  return (
    <div className="page-layout">
      <div className="page-content">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700 }}>
              {today.toLocaleString('default', { month: 'long', year: 'numeric' })}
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
              Google Calendar not connected
            </span>
          </div>

          <div className="glass-card" style={{ padding: '20px' }}>
            {/* Day headers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
              {days.map((d) => (
                <div
                  key={d}
                  style={{
                    textAlign: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    padding: '8px 0',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {cells.map((day, i) => {
                const isToday = day === today.getDate()
                return (
                  <div
                    key={i}
                    style={{
                      minHeight: '80px',
                      borderRadius: '8px',
                      padding: '8px',
                      background: day
                        ? isToday
                          ? 'linear-gradient(135deg, var(--glow-1), var(--glow-2))'
                          : 'var(--bg-base)'
                        : 'transparent',
                      border: day
                        ? isToday
                          ? '1px solid var(--border-bright)'
                          : '1px solid var(--border)'
                        : 'none',
                      transition: 'all 200ms ease',
                      cursor: day ? 'pointer' : 'default',
                    }}
                    onMouseEnter={(e) => {
                      if (day && !isToday) e.currentTarget.style.borderColor = 'var(--border-bright)'
                    }}
                    onMouseLeave={(e) => {
                      if (day && !isToday) e.currentTarget.style.borderColor = 'var(--border)'
                    }}
                  >
                    {day && (
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: isToday ? 700 : 400,
                          color: isToday ? 'var(--accent-1)' : 'var(--text-secondary)',
                        }}
                      >
                        {day}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '16px', textAlign: 'center' }}>
            Events will appear here once Google Calendar is connected in Phase 2
          </p>

        </motion.div>
      </div>
    </div>
  )
}
