'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const items = [
  'Live SQL Coding Sessions',
  'Business Problem Solving',
  'Hands-on Assignments',
  'Mock Interviews',
  'Instructor Feedback',
  'Real Dataset Case Studies',
]

export function LearningExperience() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-bg-soft">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10">
        Learning Experience
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-xl border border-gray-200/80 p-5 shadow-sm hover:border-accent/30 transition-colors"
          >
            <span className="font-semibold text-text-dark">{item}</span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
