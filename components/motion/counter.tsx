'use client'

import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

type CounterProps = {
  value: number
  format?: (n: number) => string
  duration?: number
  className?: string
}

export function Counter({ value, format = (n) => Math.round(n).toLocaleString('en-IN'), duration = 1.4, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduce) {
      node.textContent = format(value)
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = format(latest)
      },
    })
    return () => controls.stop()
  }, [inView, value, duration, format, reduce])

  return (
    <span ref={ref} className={className}>
      {format(0)}
    </span>
  )
}
