'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { toast } from 'sonner'

const INITIAL = ['/images/gallery-1.png', '/images/service-saree.png', '/images/service-hair.png']

export function ReferenceUploader() {
  const [images, setImages] = useState(INITIAL)

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <AnimatePresence initial={false}>
        {images.map((src) => (
          <motion.li key={src} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="group relative aspect-square overflow-hidden rounded-2xl bg-secondary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="Reference" className="size-full object-cover" />
            <button
              type="button"
              onClick={() => setImages((p) => p.filter((x) => x !== src))}
              className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-card opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
              aria-label="Remove reference"
            >
              <X className="size-4" aria-hidden />
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
      <li>
        <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary has-focus-visible:ring-2 has-focus-visible:ring-ring">
          <ImagePlus className="size-6" aria-hidden />
          Add image
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? [])
              if (!files.length) return
              setImages((p) => [...p, ...files.map((f) => URL.createObjectURL(f))])
              toast.success(`${files.length} reference${files.length > 1 ? 's' : ''} shared with your artist.`)
            }}
          />
        </label>
      </li>
    </ul>
  )
}
