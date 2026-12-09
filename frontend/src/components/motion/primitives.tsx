'use client'

/**
 * Shared motion building blocks for the redesigned site.
 * Every animation here respects the visitor's "reduce motion" setting
 * through the <MotionConfig reducedMotion="user"> in Providers.
 */

import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<
  HTMLMotionProps<'div'>,
  'children'
>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Infinite horizontal strip. Children are rendered twice for a seamless loop. */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
  pauseOnHover = true,
}: {
  children: ReactNode
  reverse?: boolean
  duration?: number
  className?: string
  pauseOnHover?: boolean
}) {
  return (
    <div className={`mask-x flex overflow-hidden ${pauseOnHover ? 'marquee-paused' : ''} ${className ?? ''}`}>
      <div
        className={`flex w-max shrink-0 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
