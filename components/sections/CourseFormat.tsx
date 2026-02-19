'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const segments = [
  { label: 'Practical SQL', percent: 60, color: 'bg-accent' },
  { label: 'Project Building', percent: 25, color: 'bg-highlight' },
  { label: 'Career & Portfolio Development', percent: 15, color: 'bg-primary' },
]

export function CourseFormat() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-bg-soft">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
        Course Format
      </h2>
      <p className="text-text-dark/80 mb-10">25 Hours Total</p>
      <div className="space-y-6 max-w-2xl">
        {segments.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex justify-between text-sm font-medium text-text-dark mb-2">
              <span>{s.label}</span>
              <span>{s.percent}%</span>
            </div>
            <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.percent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                className={`h-full rounded-full ${s.color}`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
