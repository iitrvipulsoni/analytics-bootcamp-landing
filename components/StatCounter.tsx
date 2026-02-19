'use client'

import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function StatCounter({
  value,
  suffix = '',
  label,
}: {
  value: number | string
  suffix?: string
  label: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState<number | string>(typeof value === 'number' ? 0 : value)

  useEffect(() => {
    if (!isInView || typeof value !== 'number') {
      if (typeof value === 'string') setDisplay(value)
      return
    }
    const duration = 1500
    const steps = 30
    const stepDuration = duration / steps
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplay(value)
        clearInterval(timer)
      } else {
        setDisplay(Math.floor(current))
      }
    }, stepDuration)
    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="text-center"
    >
      <div className="text-2xl sm:text-3xl font-bold text-highlight">
        {display}
        {suffix}
      </div>
      <div className="mt-1 text-sm font-medium text-white/90">{label}</div>
    </motion.div>
  )
}
