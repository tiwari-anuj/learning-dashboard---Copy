'use client'

import { motion } from 'framer-motion'
import { PlayCircle, Clock } from 'lucide-react'
import BentoCard from './BentoCard'

export default function NextLessonTile() {
  return (
    <BentoCard glowColor="rgba(99,179,237,0.2)" className="min-h-[140px]">
      <div className="flex flex-col justify-between h-full p-5 gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#8899b4] tracking-widest uppercase">Up Next</span>
          <span className="flex items-center gap-1 text-[10px] text-[#8899b4]">
            <Clock size={10} /> 24 min
          </span>
        </div>

        <div>
          <p className="text-xs text-[#8899b4] mb-1">Advanced React Patterns</p>
          <h3 className="font-display font-semibold text-sm text-[#e8ecf4] leading-snug">
            Chapter 5: Compound Components
          </h3>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #63b3ed, #9f7aea)' }}
        >
          <PlayCircle size={14} />
          Continue Learning
        </motion.button>
      </div>
    </BentoCard>
  )
}
