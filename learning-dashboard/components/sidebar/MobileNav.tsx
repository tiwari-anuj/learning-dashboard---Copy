'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', Icon: LayoutDashboard },
  { id: 'courses', label: 'Courses', Icon: BookOpen },
  { id: 'analytics', label: 'Stats', Icon: BarChart3 },
  { id: 'achievements', label: 'Awards', Icon: Trophy },
  { id: 'settings', label: 'Settings', Icon: Settings },
]

export default function MobileNav() {
  const [activeId, setActiveId] = useState('dashboard')

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-[#0e1117]/95 backdrop-blur-xl"
      aria-label="Mobile navigation"
    >
      <ul className="flex items-center justify-around px-2 py-2" role="list">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeId === id
          return (
            <li key={id}>
              <button
                onClick={() => setActiveId(id)}
                className="relative flex flex-col items-center gap-1 px-3 py-2 rounded-xl cursor-pointer"
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 rounded-xl bg-white/[0.07]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  size={20}
                  className="relative z-10 transition-colors duration-150"
                  style={{ color: isActive ? '#63b3ed' : '#8899b4' }}
                />
                <span
                  className="text-[10px] relative z-10 font-medium transition-colors duration-150"
                  style={{ color: isActive ? '#63b3ed' : '#8899b4' }}
                >
                  {label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
