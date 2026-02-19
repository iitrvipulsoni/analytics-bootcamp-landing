'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const types = [
  'Descriptive Analytics',
  'Diagnostic Analytics',
  'Predictive Analytics',
  'Prescriptive Analytics',
]

export function TypesOfAnalytics() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-bg-soft">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10">
        4 Types of Analytics
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {types.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl border border-gray-200/80 p-5 sm:p-6 text-center shadow-sm"
          >
            <span className="font-semibold text-text-dark">{name}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8 p-5 sm:p-6 bg-accent/10 border border-accent/30 rounded-xl"
      >
        <p className="text-text-dark font-medium">
          You will master <strong className="text-accent">Descriptive</strong> and <strong className="text-accent">Diagnostic</strong> analytics using SQL.
        </p>
      </motion.div>
    </SectionWrapper>
  )
}
