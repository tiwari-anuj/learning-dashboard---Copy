'use client'

import { motion } from 'framer-motion'
import { Flame, Zap, Target } from 'lucide-react'
import BentoCard from './BentoCard'
import type { StreakData } from '@/types'

interface HeroTileProps {
  streak: StreakData
  userName?: string
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function HeroTile({ streak, userName = 'Alex' }: HeroTileProps) {
  return (
    <BentoCard
      span="hero"
      glowColor="rgba(246,173,85,0.2)"
      className="lg:row-span-2 min-h-[220px]"
    >
      {/* Large ambient orb */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #f6ad55 0%, transparent 70%)' }}
      />

      <div className="flex flex-col justify-between h-full p-6 gap-4">
        {/* Greeting */}
        <div>
          <p className="text-xs font-mono text-[#8899b4] tracking-widest uppercase mb-1">
            {getGreeting()}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#e8ecf4] leading-tight">
            Welcome back,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f6ad55] to-[#fc8181]">
              {userName}
            </span>
          </h1>
          <p className="text-sm text-[#8899b4] mt-2">
            You&apos;re on a roll. Keep the momentum going.
          </p>
        </div>

        {/* Streak stats */}
        <div className="flex flex-wrap gap-3">
          <StreakBadge
            icon={<Flame size={14} className="text-[#f6ad55]" />}
            value={streak.current}
            label="Day Streak"
            color="#f6ad55"
          />
          <StreakBadge
            icon={<Zap size={14} className="text-[#63b3ed]" />}
            value={streak.thisWeek}
            label="This Week"
            color="#63b3ed"
          />
          <StreakBadge
            icon={<Target size={14} className="text-[#68d391]" />}
            value={streak.longest}
            label="Best Streak"
            color="#68d391"
          />
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs text-[#8899b4] mb-2">
            <span>Weekly Goal</span>
            <span className="text-[#e8ecf4] font-semibold">5 / 7 days</span>
          </div>
          <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '71%' }}
              transition={{ delay: 0.6, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#f6ad55] to-[#fc8181]"
            />
          </div>
        </div>
      </div>
    </BentoCard>
  )
}

function StreakBadge({
  icon,
  value,
  label,
  color,
}: {
  icon: React.ReactNode
  value: number
  label: string
  color: string
}) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-xl border"
      style={{
        background: `${color}10`,
        borderColor: `${color}25`,
      }}
    >
      {icon}
      <div>
        <p className="text-sm font-bold leading-none" style={{ color }}>
          {value}
        </p>
        <p className="text-[10px] text-[#8899b4] mt-0.5">{label}</p>
      </div>
    </div>
  )
}
