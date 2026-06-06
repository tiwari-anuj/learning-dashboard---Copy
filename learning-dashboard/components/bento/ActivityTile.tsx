'use client'

import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import BentoCard from './BentoCard'
import type { ActivityDay } from '@/types'

interface ActivityTileProps {
  data: ActivityDay[]
}

const INTENSITY_COLORS = [
  'rgba(255,255,255,0.04)',   // 0 - empty
  'rgba(99,179,237,0.25)',    // 1
  'rgba(99,179,237,0.45)',    // 2
  'rgba(99,179,237,0.7)',     // 3
  'rgba(79,209,199,0.9)',     // 4 - max
]

const WEEKS = 12

export default function ActivityTile({ data }: ActivityTileProps) {
  // Group into 7-row columns (weeks)
  const weeks: ActivityDay[][] = []
  for (let w = 0; w < WEEKS; w++) {
    weeks.push(data.slice(w * 7, w * 7 + 7))
  }

  const totalDays = data.filter((d) => d.count > 0).length
  const totalSessions = data.reduce((acc, d) => acc + d.count, 0)

  return (
    <BentoCard span="wide" glowColor="rgba(79,209,199,0.15)" className="min-h-[180px]">
      <div className="flex flex-col h-full p-5 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#4fd1c7]/10 border border-[#4fd1c7]/20 flex items-center justify-center">
              <Activity size={14} className="text-[#4fd1c7]" />
            </div>
            <h2 className="font-display font-semibold text-sm text-[#e8ecf4]">
              Learning Activity
            </h2>
          </div>
          <div className="flex gap-3 text-xs text-[#8899b4]">
            <span>
              <span className="text-[#e8ecf4] font-semibold">{totalDays}</span> active days
            </span>
            <span>
              <span className="text-[#e8ecf4] font-semibold">{totalSessions}</span> sessions
            </span>
          </div>
        </div>

        {/* Contribution Graph */}
        <div className="flex gap-1 flex-1 items-end overflow-x-auto pb-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: (wi * 7 + di) * 0.004,
                    type: 'spring',
                    stiffness: 400,
                    damping: 20,
                  }}
                  title={`${day.date}: ${day.count} session${day.count !== 1 ? 's' : ''}`}
                  className="w-3 h-3 rounded-[3px] cursor-pointer transition-all duration-150 hover:scale-125 hover:brightness-150"
                  style={{
                    background: INTENSITY_COLORS[day.count],
                    border: day.count > 0 ? `1px solid ${INTENSITY_COLORS[day.count]}` : '1px solid rgba(255,255,255,0.04)',
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1.5 text-xs text-[#8899b4]">
          <span>Less</span>
          {INTENSITY_COLORS.map((color, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-[3px]"
              style={{
                background: color,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </BentoCard>
  )
}
