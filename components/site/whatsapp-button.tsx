'use client'

import { motion, useReducedMotion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { BRAND } from '@/lib/mock-data'

export function WhatsAppButton() {
  const reduce = useReducedMotion()
  const href = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hello Swarna Atelier, I would like to enquire about bridal services.')}`
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex h-14 items-center gap-2 rounded-full bg-success pr-5 pl-4 text-primary-foreground shadow-lift"
      initial={{ opacity: 0, scale: reduce ? 1 : 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      whileHover={reduce ? undefined : { y: -3 }}
    >
      <MessageCircle className="size-6" aria-hidden />
      <span className="hidden text-sm font-medium sm:inline">WhatsApp us</span>
    </motion.a>
  )
}
