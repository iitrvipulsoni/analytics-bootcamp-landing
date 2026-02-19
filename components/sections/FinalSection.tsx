'use client'

import { motion } from 'framer-motion'

const steps = [
  'Complete this demo class to understand the course structure',
  'Ask any questions you have about the training',
  'Enroll in the full certification program',
  'Join a community of analytics professionals',
]

export function FinalSection() {
  return (
    <section className="bg-primary text-white py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
          🚀 Ready to Begin Your Journey?
        </h2>
        <p className="text-white/90 text-lg max-w-xl mx-auto mb-12">
          Transform your career with practical SQL mastery and real portfolio projects.
        </p>

        <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-left">
          <h3 className="font-bold text-white text-lg mb-4">What&apos;s Next?</h3>
          <ul className="space-y-3">
            {steps.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 text-white/95"
              >
                <span className="text-highlight font-bold flex-shrink-0">✅</span>
                {step}
              </motion.li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-white/80 text-sm">
          Questions? Let&apos;s discuss how this course aligns with your career goals!
        </p>
      </motion.div>
    </section>
  )
}
