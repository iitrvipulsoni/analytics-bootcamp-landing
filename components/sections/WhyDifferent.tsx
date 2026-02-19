'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const features = [
  'Portfolio-First Learning',
  'Business-Based SQL Training',
  'Choose Any 2 Projects from 5',
  'Real Datasets, Not Toy Examples',
  'Interview-Ready Preparation',
]

function CheckIcon() {
  return (
    <svg className="w-6 h-6 text-highlight flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

export function WhyDifferent() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-bg-soft">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10">
        Why This Bootcamp is Different
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="flex items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-accent/30 transition-shadow"
          >
            <CheckIcon />
            <span className="font-semibold text-text-dark text-base">{feature}</span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
