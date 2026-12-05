
'use client'

import type { HTMLAttributes, ReactNode } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  delay?: number
  y?: number
}

export function Reveal({ children, ...props }: Props) {
  return <div {...props}>{children}</div>
}

export function Stagger({ children, ...props }: Props) {
  return <div {...props}>{children}</div>
}

export function StaggerItem({ children, ...props }: Props) {
  return <div {...props}>{children}</div>
}
