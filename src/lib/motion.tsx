import { useEffect, useRef, type ReactNode } from 'react'
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { usePrefersReducedMotion } from './hooks'

export const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

// Words rise out of a clipped mask. Plays on mount (hero) or when scrolled into view.
export function StaggerText({ text, className = '', inView = false, play = true }: { text: string; className?: string; inView?: boolean; play?: boolean }) {
  const words = text.split(' ')
  const target = inView ? { whileInView: { y: 0 }, viewport: { once: true, margin: '-10% 0px' } } : { animate: play ? { y: 0 } : { y: '110%' } }
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            {...target}
            transition={{ duration: 1, delay: (inView ? 0.05 : 0.15) + i * 0.07, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-gold-deep via-gold to-ivory"
      style={{ scaleX }}
    />
  )
}

// Counts up to `to` when scrolled into view; renders the final value for reduced motion.
export function Counter({ to, className = '' }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = usePrefersReducedMotion()
  const value = useMotionValue(0)
  const rounded = useTransform(value, (v) => Math.round(v).toString())

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(value, to, { duration: 2, ease })
    return () => controls.stop()
  }, [inView, reduced, to, value])

  return reduced ? <span className={className}>{to}</span> : <motion.span ref={ref} className={className}>{rounded}</motion.span>
}

// A thin gold rule that draws itself in.
export function Rule({ className = '' }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`gold-rule origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, delay: 0.3, ease }}
    />
  )
}

// A decorative ornament: two lines and a diamond that draw in.
export function Ornament({ className = '' }: { className?: string }) {
  const draw = (delay: number) => ({
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: 1.2, delay, ease },
  })
  return (
    <svg aria-hidden="true" viewBox="0 0 240 24" className={`mx-auto h-6 w-60 text-gold ${className}`} fill="none" stroke="currentColor" strokeWidth="1">
      <motion.path d="M0 12 H100" {...draw(0)} />
      <motion.path d="M120 3 L129 12 L120 21 L111 12 Z" {...draw(0.5)} />
      <motion.path d="M140 12 H240" {...draw(0)} />
    </svg>
  )
}

// Pulls its child slightly toward the pointer. Fine pointers and full-motion only.
export function Magnetic({ children, strength = 0.3, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const reduced = usePrefersReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 18 })
  const y = useSpring(0, { stiffness: 220, damping: 18 })
  const ref = useRef<HTMLDivElement>(null)
  if (reduced) return <div className={`inline-block ${className}`}>{children}</div>
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
