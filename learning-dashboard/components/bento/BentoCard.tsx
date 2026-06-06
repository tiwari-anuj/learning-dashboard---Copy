'use client'

import { motion } from 'framer-motion'
import { itemVariants } from './BentoGrid'

interface BentoCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
  span?: 'default' | 'wide' | 'tall' | 'hero'
}

const spanClasses = {
  default: '',
  wide: 'sm:col-span-2',
  tall: 'sm:row-span-2',
  hero: 'sm:col-span-2 lg:col-span-2',
}

export default function BentoCard({
  children,
  className = '',
  glowColor = 'rgba(99,179,237,0.15)',
  span = 'default',
}: BentoCardProps) {
  return (
    <motion.article
      variants={itemVariants}
      whileHover={{
        scale: 1.015,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      className={`
        relative rounded-2xl overflow-hidden
        bg-[#111520] border border-white/[0.06]
        grain-overlay bento-glow
        ${spanClasses[span]}
        ${className}
      `}
      style={
        {
          '--glow-color': glowColor,
        } as React.CSSProperties
      }
    >
      {/* Gradient mesh background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 80% 0%, ${glowColor} 0%, transparent 60%)`,
        }}
      />
      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  )
}
