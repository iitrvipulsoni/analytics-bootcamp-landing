'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const deliverables = [
  'Structured SQL Scripts',
  'KPI Calculations',
  'Business Insight Summary',
  'GitHub Repository',
  'Dashboard (Power BI or Tableau)',
  'Professional Project Documentation',
]

const projects = [
  {
    num: 1,
    title: 'E-Commerce Business Performance Analysis',
    items: ['Revenue trends', 'Customer lifetime value', 'Product performance', 'Repeat purchase rate', 'Category contribution'],
  },
  {
    num: 2,
    title: 'HR & Employee Attrition Analytics',
    items: ['Attrition rate', 'Department performance', 'Salary distribution', 'Tenure analysis', 'Workforce insights'],
  },
  {
    num: 3,
    title: 'Customer Retention & Churn Analysis',
    items: ['Churn logic', 'Retention % by cohort', 'Repeat purchase behavior', 'Customer segmentation', 'Revenue impact'],
  },
  {
    num: 4,
    title: 'Financial Performance Dashboard',
    items: ['Profitability analysis', 'Cost breakdown', 'Department expense tracking', 'Margin trends', 'KPI reporting'],
  },
  {
    num: 5,
    title: 'Marketing Campaign Performance Analysis',
    items: ['Conversion rate', 'ROI analysis', 'Campaign comparison', 'Funnel performance', 'Channel effectiveness'],
  },
]

export function PortfolioProjects() {
  return (
    <SectionWrapper className="py-20 sm:py-24 bg-primary text-white">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
          Build 2 Professional Portfolio Projects of Your Choice
        </h2>
        <p className="text-white/90 text-lg">
          You will select any 2 real-world business projects and build them end-to-end under guidance.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-14">
        {projects.map((proj, i) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-start gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-lg font-bold flex-shrink-0">
                {proj.num}
              </span>
              <h3 className="font-bold text-xl text-white leading-tight pt-1">
                {proj.title}
              </h3>
            </div>
            <ul className="space-y-2 pl-0">
              {proj.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-highlight flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 sm:p-8"
      >
        <h3 className="font-bold text-white text-lg mb-4">Deliverables for each project</h3>
        <div className="flex flex-wrap gap-3">
          {deliverables.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-highlight/20 text-highlight font-medium text-sm"
            >
              <span className="text-highlight">✔</span> {d}
            </span>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
