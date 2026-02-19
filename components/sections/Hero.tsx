'use client'

import { motion } from 'framer-motion'
import { StatCounter } from '../StatCounter'

export function Hero() {
  return (
    <section className="relative bg-primary text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-primary/95" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-6xl mx-auto"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white sm:whitespace-nowrap">
            Data Analytics & SQL Professional Training
          </h1>
          <p className="mt-4 text-xl sm:text-2xl font-semibold text-accent">
            Master SQL. Build Real Projects. Become Job-Ready.
          </p>
          <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
            An intensive 25-hour SQL-focused Data Analytics Bootcamp designed to transform beginners into confident, portfolio-ready Data Analysts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10"
        >
          <StatCounter value={4} label="Types of Analytics" />
          <StatCounter value={5} label="Core SQL Skill Areas" />
          <StatCounter value={5} label="Portfolio Project Options" />
          <StatCounter value="∞" label="Career Opportunities" />
        </motion.div>
      </div>
    </section>
  )
}
