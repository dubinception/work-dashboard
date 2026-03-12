import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Nav from '@/components/Nav'
import Home from '@/pages/Home'
import Email from '@/pages/Email'
import CalendarPage from '@/pages/CalendarPage'
import Tickets from '@/pages/Tickets'
import Tasks from '@/pages/Tasks'
import ClaudePage from '@/pages/ClaudePage'
import useThemeStore from '@/store/useThemeStore'

export default function App() {
  const applyTheme = useThemeStore((s) => s.applyTheme)

  useEffect(() => {
    applyTheme()
  }, [applyTheme])

  return (
    <BrowserRouter>
      {/* Animated grid background */}
      <div className="grid-bg" />

      {/* Hero gradient overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          background: 'var(--gradient-hero)',
          pointerEvents: 'none',
        }}
      />

      <Nav />

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/email"    element={<Email />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/tickets"  element={<Tickets />} />
          <Route path="/tasks"    element={<Tasks />} />
          <Route path="/claude"   element={<ClaudePage />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}
