'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const roles = [
  'Data Analyst',
  'Junior Data Analyst',
  'Business Intelligence Analyst',
  'SQL Developer (Entry Level)',
  'Reporting Analyst',
  'Operations Analyst',
  'Marketing Analyst',
  'Product Analyst',
  'Financial Analyst',
  'Data Reporting Executive',
  'MIS Executive',
  'Analytics Associate',
]

const industries = [
  'Retail',
  'Finance',
  'Healthcare',
  'E-Commerce',
  'Technology',
  'Consulting',
  'EdTech',
  'Logistics',
]

export function CareerOutcomes() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-white">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10">
        Career Outcomes
      </h2>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
        <div>
          <h3 className="font-bold text-primary mb-4">Expanded roles</h3>
          <div className="flex flex-wrap gap-2">
            {roles.map((role, i) => (
              <motion.span
                key={role}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
                className="px-3 py-1.5 rounded-lg bg-bg-soft text-text-dark text-sm font-medium"
              >
                {role}
              </motion.span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-primary mb-4">Industries hiring</h3>
          <div className="flex flex-wrap gap-2">
            {industries.map((ind, i) => (
              <motion.span
                key={ind}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                className="px-3 py-1.5 rounded-lg bg-accent/10 text-accent font-medium text-sm"
              >
                {ind}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
