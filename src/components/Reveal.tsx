import { motion, useReducedMotion } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

/* Subtle scroll reveal: content starts visible for reduced-motion users and for
   anything already in view; the animation only adds a short rise/fade. */
export function Reveal({
  children,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as] as ElementType
  if (reduced) return <MotionTag>{children}</MotionTag>
  return (
    <MotionTag
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </MotionTag>
  )
}