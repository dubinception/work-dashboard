import { motion } from 'framer-motion'

const statusCols = [
  { label: 'Open',        color: 'var(--tier-1)' },
  { label: 'In Progress', color: 'var(--tier-2)' },
  { label: 'Resolved',    color: 'var(--success)' },
]

export default function Tickets() {
  return (
    <div className="page-layout">
      <div className="page-content">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700 }}>
              Tickets · KACE SMA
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
              KACE not connected
            </span>
          </div>

          {/* Swimlanes */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {statusCols.map((col) => (
              <div key={col.label} className="glass-card" style={{ padding: '16px', minHeight: '300px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '16px',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: col.color,
                      boxShadow: `0 0 8px ${col.color}`,
                    }}
                  />
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: col.color }}>
                    {col.label}
                  </span>
                  <span
                    style={{
                      marginLeft: 'auto',
                      background: 'var(--bg-base)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '2px 8px',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    0
                  </span>
                </div>

                <div
                  style={{
                    padding: '24px',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                    border: '1px dashed var(--border)',
                    borderRadius: '8px',
                  }}
                >
                  Connect KACE SMA<br />to see tickets
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </div>
  )
}
