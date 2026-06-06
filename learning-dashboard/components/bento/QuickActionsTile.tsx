'use client'

import { motion } from 'framer-motion'
import { Play, Plus, Calendar, BookMarked } from 'lucide-react'
import BentoCard from './BentoCard'

const ACTIONS = [
  { icon: Play, label: 'Resume', color: '#63b3ed', bg: 'rgba(99,179,237,0.12)' },
  { icon: Plus, label: 'New', color: '#68d391', bg: 'rgba(104,211,145,0.12)' },
  { icon: Calendar, label: 'Schedule', color: '#9f7aea', bg: 'rgba(159,122,234,0.12)' },
  { icon: BookMarked, label: 'Saved', color: '#f6ad55', bg: 'rgba(246,173,85,0.12)' },
]

export default function QuickActionsTile() {
  return (
    <BentoCard glowColor="rgba(159,122,234,0.15)">
      <div className="flex flex-col h-full p-5 gap-4">
        <h2 className="font-display font-semibold text-sm text-[#e8ecf4]">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-2 flex-1">
          {ACTIONS.map(({ icon: Icon, label, color, bg }, i) => (
            <motion.button
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.07, type: 'spring', stiffness: 300, damping: 20 }}
              whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              whileTap={{ scale: 0.96 }}
              className="flex flex-col items-center justify-center gap-2 rounded-xl py-3 cursor-pointer border border-white/[0.05] transition-colors duration-150"
              style={{ background: bg }}
            >
              <Icon size={18} style={{ color }} />
              <span className="text-xs font-medium" style={{ color }}>{label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </BentoCard>
  )
}
