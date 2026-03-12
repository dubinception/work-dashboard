import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Task {
  id: number
  text: string
  done: boolean
  priority: 'high' | 'medium' | 'low'
}

const priorityColor = {
  high:   'var(--tier-1)',
  medium: 'var(--tier-2)',
  low:    'var(--text-muted)',
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Connect Gmail API (Phase 2)',    done: false, priority: 'high' },
    { id: 2, text: 'Connect Google Calendar (Phase 2)', done: false, priority: 'high' },
    { id: 3, text: 'Set up KACE SMA API token',     done: false, priority: 'medium' },
    { id: 4, text: 'Talk to Google admin re: OAuth', done: false, priority: 'medium' },
    { id: 5, text: 'Create Cloudflare D1 database',  done: false, priority: 'low' },
  ])
  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    const text = newTask.trim()
    if (!text) return
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false, priority: 'medium' }])
    setNewTask('')
  }

  const toggle = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  return (
    <div className="page-layout">
      <div className="page-content" style={{ maxWidth: '800px' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '24px',
            }}
          >
            Tasks
          </h1>

          {/* Add task */}
          <div
            className="glass-card"
            style={{ padding: '16px', display: 'flex', gap: '12px', marginBottom: '20px' }}
          >
            <input
              type="text"
              placeholder="Add a task…"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              style={{
                flex: 1,
                background: 'var(--bg-base)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '10px 14px',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 200ms ease',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--border-bright)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
            />
            <button
              onClick={addTask}
              style={{
                background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                padding: '10px 20px',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.875rem',
                whiteSpace: 'nowrap',
              }}
            >
              + Add
            </button>
          </div>

          {/* Task list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <AnimatePresence>
              {tasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16, height: 0 }}
                  className="glass-card"
                  style={{
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    opacity: task.done ? 0.5 : 1,
                  }}
                >
                  {/* Priority dot */}
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: priorityColor[task.priority],
                      flexShrink: 0,
                      boxShadow: `0 0 6px ${priorityColor[task.priority]}`,
                    }}
                  />

                  {/* Checkbox */}
                  <button
                    onClick={() => toggle(task.id)}
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '6px',
                      border: `2px solid ${task.done ? 'var(--success)' : 'var(--border-bright)'}`,
                      background: task.done ? 'var(--success)' : 'transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 200ms ease',
                      color: '#fff',
                      fontSize: '0.7rem',
                    }}
                  >
                    {task.done ? '✓' : ''}
                  </button>

                  <span
                    style={{
                      flex: 1,
                      fontSize: '0.9rem',
                      color: task.done ? 'var(--text-muted)' : 'var(--text-primary)',
                      textDecoration: task.done ? 'line-through' : 'none',
                      transition: 'all 200ms ease',
                    }}
                  >
                    {task.text}
                  </span>

                  <span
                    style={{
                      fontSize: '0.72rem',
                      color: priorityColor[task.priority],
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      fontWeight: 600,
                    }}
                  >
                    {task.priority}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {tasks.filter((t) => t.done).length > 0 && (
            <button
              onClick={() => setTasks((prev) => prev.filter((t) => !t.done))}
              style={{
                marginTop: '16px',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                color: 'var(--text-muted)',
                padding: '8px 16px',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              Clear completed ({tasks.filter((t) => t.done).length})
            </button>
          )}

        </motion.div>
      </div>
    </div>
  )
}
