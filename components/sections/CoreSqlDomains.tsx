'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const domains = [
  { title: 'Domain 1: Data Retrieval', desc: 'SELECT, WHERE, ORDER BY, filtering, and structured data extraction.' },
  { title: 'Domain 2: Data Aggregation', desc: 'GROUP BY, HAVING, aggregate functions, and summary metrics.' },
  { title: 'Domain 3: Data Relationships', desc: 'JOINs, subqueries, and multi-table analysis.' },
  { title: 'Domain 4: Advanced Analysis', desc: 'Window functions, CTEs, and business-focused SQL patterns.' },
]

export function CoreSqlDomains() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-white">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10">
        Core SQL Domains
      </h2>
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
        {domains.map((d, i) => (
          <motion.div
            key={d.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="border border-gray-200 rounded-xl p-5 sm:p-6 bg-bg-soft/50"
          >
            <h3 className="font-bold text-primary">{d.title}</h3>
            <p className="mt-2 text-text-dark/90 text-sm leading-relaxed">{d.desc}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
