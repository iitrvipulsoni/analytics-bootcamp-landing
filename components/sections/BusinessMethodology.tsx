'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const phases = [
  { step: 1, title: 'Problem Definition', desc: 'Clarify business questions and success criteria.' },
  { step: 2, title: 'Data Understanding', desc: 'Explore data sources, schema, and quality.' },
  { step: 3, title: 'Data Querying', desc: 'Write and refine SQL to extract relevant data.' },
  { step: 4, title: 'KPI Development', desc: 'Define and calculate key performance indicators.' },
  { step: 5, title: 'Insight Communication', desc: 'Summarize findings and present to stakeholders.' },
]

export function BusinessMethodology() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-bg-soft">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10">
        Business Analysis Methodology
      </h2>
      <div className="relative">
        <div className="absolute left-4 sm:left-5 top-0 bottom-0 w-0.5 bg-primary/20 rounded-full" />
        <ul className="space-y-0">
          {phases.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative pl-12 sm:pl-14 pb-8 last:pb-0"
            >
              <div className="absolute left-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                {p.step}
              </div>
              <h3 className="font-bold text-primary">{p.title}</h3>
              <p className="mt-1 text-text-dark/90 text-sm">{p.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  )
}
