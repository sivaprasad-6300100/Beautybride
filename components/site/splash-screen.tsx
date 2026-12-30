'use client'

import { useEffect, useState } from 'react'
import s from './splash-screen.module.css'

type Variant = 'ring' | 'arch' | 'thread'
const KEY = 'bb-splash-seen'

export function SplashScreen({ variant = 'arch' }: { variant?: Variant }) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    // show once per browser session
    try {
      if (sessionStorage.getItem(KEY)) return setShow(false)
    } catch {}
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [])

  function finish() {
    try { sessionStorage.setItem(KEY, '1') } catch {}
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      className={`${s.splash} ${s[variant]}`}
      aria-hidden="true"
      onClick={finish}
      onAnimationEnd={(e) => e.target === e.currentTarget && finish()}
    >
      <svg className={s.logo} viewBox="0 0 120 150">
        {variant === 'ring' && <circle className={s.stroke} cx="60" cy="75" r="56" pathLength="1" />}
        {variant === 'arch' && (
          <>
            <path className={s.stroke} d="M8 146V62C8 34 40 26 60 4c20 22 52 30 52 58v84" pathLength="1" />
            <path className={`${s.stroke} ${s.second}`} d="M17 146V64c0-22 28-31 43-48 15 17 43 26 43 48v82" pathLength="1" />
          </>
        )}
        <text className={s.monogram} x="60" y="91" textAnchor="middle">Bb</text>
      </svg>

      <p className={s.name}>Beautybride</p>
      <svg className={s.underline} viewBox="0 0 200 20">
        <path className={s.stroke} d="M2 12C40 2 70 18 100 10s60-8 98 0" pathLength="1" />
      </svg>
      <p className={s.tagline}>Couture Bridal Studio</p>
    </div>
  )
}