'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import * as LucideIcons from 'lucide-react'
import { BookOpen } from 'lucide-react'
import BentoCard from './BentoCard'
import type { Course } from '@/types'

interface CourseCardProps {
  course: Course
}

const COURSE_GRADIENTS = [
  { from: '#63b3ed', to: '#9f7aea', glow: 'rgba(99,179,237,0.2)' },
  { from: '#4fd1c7', to: '#63b3ed', glow: 'rgba(79,209,199,0.2)' },
  { from: '#9f7aea', to: '#fc8181', glow: 'rgba(159,122,234,0.2)' },
  { from: '#68d391', to: '#4fd1c7', glow: 'rgba(104,211,145,0.2)' },
]

function getDynamicIcon(iconName: string): React.ElementType {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>
  return icons[iconName] || BookOpen
}

function getGradient(id: string) {
  // Deterministic gradient from course id
  const index = id.charCodeAt(0) % COURSE_GRADIENTS.length
  return COURSE_GRADIENTS[index]
}

export default function CourseCard({ course }: CourseCardProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const gradient = getGradient(course.id)
  const DynamicIcon = getDynamicIcon(course.icon_name)

  return (
    <BentoCard glowColor={gradient.glow}>
      {/* Subtle gradient mesh */}
      <div
        className="absolute bottom-0 left-0 w-32 h-32 opacity-15 blur-2xl pointer-events-none rounded-full"
        style={{
          background: `radial-gradient(circle, ${gradient.from} 0%, transparent 70%)`,
        }}
      />

      <div className="flex flex-col h-full p-5 gap-4" ref={ref}>
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: `linear-gradient(135deg, ${gradient.from}25, ${gradient.to}15)`,
            border: `1px solid ${gradient.from}30`,
          }}
        >
          <DynamicIcon
            size={20}
            style={{
              color: gradient.from,
            }}
          />
        </div>

        {/* Title */}
        <div className="flex-1">
          <h3 className="font-display font-semibold text-sm text-[#e8ecf4] leading-snug line-clamp-2">
            {course.title}
          </h3>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-[#8899b4]">Progress</span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-xs font-semibold"
              style={{ color: gradient.from }}
            >
              {course.progress}%
            </motion.span>
          </div>

          {/* Progress bar track */}
          <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${course.progress}%` } : {}}
              transition={{
                delay: 0.3,
                duration: 1.2,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${gradient.from}, ${gradient.to})`,
                boxShadow: `0 0 8px ${gradient.from}80`,
              }}
            />
          </div>
        </div>
      </div>
    </BentoCard>
  )
}
