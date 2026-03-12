import { motion } from 'framer-motion'

export default function ClaudePage() {
  return (
    <div className="page-layout">
      <div className="page-content" style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', height: 'calc(100vh - var(--nav-height) - 48px)' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            Claude Assistant
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>
            Ask Claude about your emails, calendar, tickets, and tasks.
          </p>

          {/* Chat area */}
          <div
            className="glass-card"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Messages */}
            <div
              style={{
                flex: 1,
                padding: '24px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ textAlign: 'center', opacity: 0.4 }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>◈</div>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Claude integration coming in Phase 4
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                  Will have full access to your dashboard data
                </p>
              </div>
            </div>

            {/* Suggested prompts */}
            <div
              style={{
                padding: '12px 20px',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              {[
                "What's most urgent today?",
                'Summarize my week',
                'Which tickets have been open longest?',
                'Draft a reply to my latest email',
              ].map((p) => (
                <button
                  key={p}
                  disabled
                  style={{
                    background: 'var(--bg-base)',
                    border: '1px solid var(--border)',
                    borderRadius: '20px',
                    color: 'var(--text-muted)',
                    padding: '6px 14px',
                    fontSize: '0.8rem',
                    cursor: 'not-allowed',
                    opacity: 0.6,
                  }}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <div
              style={{
                padding: '16px 20px',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                gap: '12px',
              }}
            >
              <input
                type="text"
                placeholder="Message Claude… (coming in Phase 4)"
                disabled
                style={{
                  flex: 1,
                  background: 'var(--bg-base)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '12px 16px',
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
                  padding: '12px 24px',
                  fontWeight: 600,
                  cursor: 'not-allowed',
                  opacity: 0.4,
                  fontSize: '0.875rem',
                }}
              >
                Send
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
