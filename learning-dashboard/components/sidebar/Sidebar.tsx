'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import type { NavItem } from '@/types'

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '#' },
  { id: 'courses', label: 'My Courses', icon: 'BookOpen', href: '#' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3', href: '#' },
  { id: 'achievements', label: 'Achievements', icon: 'Trophy', href: '#' },
  { id: 'settings', label: 'Settings', icon: 'Settings', href: '#' },
]

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
}

interface SidebarProps {
  className?: string
}

export default function Sidebar({ className = '' }: SidebarProps) {
  const [activeId, setActiveId] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`
        relative hidden md:flex flex-col h-full
        bg-[#0e1117] border-r border-white/[0.05]
        overflow-hidden shrink-0
        ${className}
      `}
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/[0.05]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#63b3ed] to-[#9f7aea] flex items-center justify-center shrink-0">
          <Sparkles size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="font-display font-bold text-sm tracking-wide text-[#e8ecf4] whitespace-nowrap"
            >
              LearnOS
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <div className="flex flex-col gap-1 p-3 flex-1">
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon]
          const isActive = activeId === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer w-full text-left transition-colors duration-150"
              style={{ color: isActive ? '#e8ecf4' : '#8899b4' }}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active background pill */}
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-lg bg-white/[0.07] border border-white/[0.08]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <Icon size={18} className="shrink-0 relative z-10" />

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="text-sm font-medium relative z-10 whitespace-nowrap font-body"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>

      {/* User Avatar */}
      <div className="p-3 border-t border-white/[0.05]">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#f6ad55] to-[#9f7aea] shrink-0 flex items-center justify-center text-xs font-bold text-white">
            A
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="min-w-0"
              >
                <p className="text-xs font-semibold text-[#e8ecf4] truncate">Alex Chen</p>
                <p className="text-xs text-[#8899b4] truncate">Pro Member</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-[#0e1117] border border-white/10 flex items-center justify-center text-[#8899b4] hover:text-[#e8ecf4] transition-colors z-20 cursor-pointer"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.nav>
  )
}
