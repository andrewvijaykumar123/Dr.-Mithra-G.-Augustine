import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ease } from '../lib/motion'

export const INTRO_KEY = 'mga-intro-seen'

export function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (navigator.webdriver) return false
  if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#') return false
  try {
    return !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return false
  }
}

// Cinematic opening: a monogram draws itself, then the two navy panels part to reveal the hero.
export function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch { /* storage unavailable */ }
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const t = setTimeout(() => setLeaving(true), 3000)
    const skip = () => setLeaving(true)
    window.addEventListener('keydown', skip)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', skip)
      html.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(onReveal, 350)
    return () => clearTimeout(t)
  }, [leaving, onReveal])

  const panel = 'absolute inset-x-0 h-1/2 bg-navy'
  const wipe = { duration: 1.05, ease }
  return (
    <div aria-hidden="true" data-testid="intro" onClick={() => setLeaving(true)} className="fixed inset-0 z-[100] cursor-pointer">
      <motion.div className={`${panel} top-0`} animate={{ y: leaving ? '-101%' : 0 }} transition={wipe} onAnimationComplete={() => leaving && onDone()} />
      <motion.div className={`${panel} bottom-0`} animate={{ y: leaving ? '101%' : 0 }} transition={wipe} />
      <motion.div
        className="absolute inset-0 grid place-items-center px-6 text-center text-ivory"
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.06 : 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <div>
          <svg viewBox="0 0 120 120" className="mx-auto h-28 w-28 text-gold" fill="none" stroke="currentColor" strokeWidth="1">
            <motion.circle cx="60" cy="60" r="56" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease }} />
            <motion.circle cx="60" cy="60" r="50" strokeOpacity="0.4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.2, ease }} />
            <motion.text
              x="60" y="71" textAnchor="middle" fill="currentColor" stroke="none" fontSize="30"
              style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.08em' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.9 }}
            >
              MGA
            </motion.text>
          </svg>
          <motion.p className="display mt-8 text-3xl uppercase tracking-[0.18em] sm:text-4xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1, ease }}>
            Dr. Mithra G. Augustine
          </motion.p>
          <motion.p className="eyebrow mt-4 text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}>
            Madras Christian College · Principal 1981–1989
          </motion.p>
          <motion.p className="mt-10 text-xs tracking-widest text-stone" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.8 }}>
            Click or press any key to skip
          </motion.p>
        </div>
      </motion.div>
    </div>
  )
}
