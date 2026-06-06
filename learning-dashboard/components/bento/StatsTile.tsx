'use client'

import { motion } from 'framer-motion'
import { Clock, TrendingUp, Star } from 'lucide-react'
import BentoCard from './BentoCard'

interface StatItem {
  icon: React.ElementType
  label: string
  value: string
  subtext: string
  color: string
}

const STATS: StatItem[] = [
  {
    icon: Clock,
    label: 'Study Time',
    value: '47h',
    subtext: 'this month',
    color: '#63b3ed',
  },
  {
    icon: TrendingUp,
    label: 'Avg Score',
    value: '94%',
    subtext: 'last 5 quizzes',
    color: '#68d391',
  },
  {
    icon: Star,
    label: 'XP Earned',
    value: '2,840',
    subtext: 'total points',
    color: '#f6ad55',
  },
]

export default function StatsTile() {
  return (
    <BentoCard glowColor="rgba(104,211,145,0.15)" className="min-h-[160px]">
      <div className="flex flex-col h-full p-5 gap-4">
        <h2 className="font-display font-semibold text-sm text-[#e8ecf4]">Your Stats</h2>

        <div className="flex flex-col gap-3 flex-1 justify-center">
          {STATS.map(({ icon: Icon, label, value, subtext, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 260, damping: 22 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon size={13} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#8899b4] leading-none">{label}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#e8ecf4] leading-none">{value}</p>
                <p className="text-[10px] text-[#4a5568] mt-0.5">{subtext}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </BentoCard>
  )
}
