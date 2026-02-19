'use client'

import { SectionWrapper } from '../SectionWrapper'
import { motion } from 'framer-motion'

const benefits = [
  'Improve revenue performance',
  'Optimize operations',
  'Understand customer behavior',
  'Reduce risk',
  'Identify growth opportunities',
]

function ChartIcon() {
  return (
    <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  )
}

function LightbulbIcon() {
  return (
    <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.383a9.997 9.997 0 01-3.75 1.38 9.997 9.997 0 01-3.75-1.38m0 0A9.959 9.959 0 0112 18m0 0a9.959 9.959 0 001.5-.189m-1.5.189a9.959 9.959 0 001.5.189m0 0a9.959 9.959 0 013.75 1.38" />
    </svg>
  )
}

export function WhatIsDataAnalytics() {
  return (
    <SectionWrapper className="py-16 sm:py-20 bg-white">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8">
        What is Data Analytics
      </h2>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <ChartIcon />
          </div>
          <div>
            <p className="text-text-dark leading-relaxed text-lg">
              Data Analytics is the systematic process of collecting, cleaning, transforming, and analyzing data to extract meaningful insights that drive business decisions.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <LightbulbIcon />
          </div>
          <div>
            <p className="font-semibold text-primary mb-3">It helps organizations:</p>
            <ul className="space-y-2">
              {benefits.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 text-text-dark"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-highlight flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
