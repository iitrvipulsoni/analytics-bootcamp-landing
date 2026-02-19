'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const tools = [
  'MySQL',
  'Google Sheets',
  'Excel',
  'Power BI',
  'Tableau',
  'GitHub',
]

export function ToolsYoullUse() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-white">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6">
        Tools You&apos;ll Use
      </h2>
      <div className="flex flex-wrap gap-3 sm:gap-4 mb-6">
        {tools.map((tool, i) => (
          <motion.span
            key={tool}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="px-5 py-2.5 rounded-xl border-2 border-accent/40 bg-accent/5 text-primary font-semibold text-sm sm:text-base"
          >
            {tool}
          </motion.span>
        ))}
      </div>
      <p className="text-text-dark/80 text-sm max-w-2xl">
        Light alignment with Microsoft and Google certifications. Portfolio-first focus.
      </p>
    </SectionWrapper>
  )
}
