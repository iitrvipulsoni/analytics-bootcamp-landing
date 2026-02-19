'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const modules = [
  {
    title: 'Module 1: Data Analytics Foundations',
    description: 'Introduction to data analytics, business questions vs technical questions, analyst workflow, and real-world case examples.',
  },
  {
    title: 'Module 2: SQL Fundamentals',
    description: 'Databases and tables, data types, SELECT, WHERE, ORDER BY, GROUP BY, HAVING, aggregate functions, and DISTINCT—tied to business questions.',
  },
  {
    title: 'Module 3: Advanced SQL for Business',
    description: 'JOINs, subqueries, window functions, CASE statements, CTEs, and real business problems: retention, cohort analysis, revenue growth, churn.',
  },
  {
    title: 'Module 4: Business Data Analysis Projects',
    description: 'Hands-on project work. Select and build 2 portfolio projects from 5 options with real datasets and guided execution.',
  },
  {
    title: 'Module 5: Portfolio & Career Development',
    description: 'GitHub setup, project documentation, resume optimization, mock interviews, and career positioning for analytics roles.',
  },
]

export function CourseStructure() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-white">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
        Complete Course Structure (25 Hours)
      </h2>
      <p className="text-text-dark/80 mb-10">A structured path from foundations to portfolio-ready outcomes.</p>
      <div className="relative">
        <div className="absolute left-4 sm:left-5 top-0 bottom-0 w-0.5 bg-accent/30 rounded-full" />
        <ul className="space-y-0">
          {modules.map((mod, i) => (
            <motion.li
              key={mod.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-12 sm:pl-14 pb-10 last:pb-0"
            >
              <div className="absolute left-0 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                {i + 1}
              </div>
              <h3 className="font-bold text-primary text-lg">{mod.title}</h3>
              <p className="mt-2 text-text-dark/90 leading-relaxed">{mod.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  )
}
