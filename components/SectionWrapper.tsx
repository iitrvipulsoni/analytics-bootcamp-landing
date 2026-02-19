'use client'

import { motion } from 'framer-motion'

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: 'easeOut' },
}

export function SectionWrapper({
  children,
  className = '',
  as = 'section',
}: {
  children: React.ReactNode
  className?: string
  as?: 'section' | 'div'
}) {
  const Comp = as
  return (
    <Comp className={className}>
      <motion.div
        {...fadeIn}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </Comp>
  )
}

export { fadeIn }
