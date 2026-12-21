import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls, useMotionValue, useSpring } from 'motion/react'
import { ease } from '../lib/motion'
import { useMedia, usePrefersReducedMotion } from '../lib/hooks'

const interactive = 'a,button,[role="tab"],input,textarea,select,summary,label'

// A soft gold ring that trails the pointer and swells over interactive elements. The native cursor stays visible.
export function Cursor() {
  const fine = useMedia('(pointer: fine)')
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const enabled = fine && !reduced

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHover(!!(e.target as Element | null)?.closest?.(interactive))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-gold"
        style={{ x: rx, y: ry }}
        animate={{ scale: hover ? 1.8 : 1, opacity: visible ? 1 : 0, backgroundColor: hover ? 'rgba(198,166,107,0.16)' : 'rgba(198,166,107,0)' }}
        transition={{ duration: 0.3, ease }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-gold"
        style={{ x, y }}
        animate={{ opacity: visible && !hover ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </>
  )
}

// A navy curtain that sweeps up and away each time the page route changes.
export function RouteCurtain({ routeKey }: { routeKey: string }) {
  const reduced = usePrefersReducedMotion()
  const controls = useAnimationControls()
  const prev = useRef(routeKey)

  useEffect(() => {
    if (prev.current === routeKey) return
    prev.current = routeKey
    if (reduced) return
    let cancelled = false
    ;(async () => {
      controls.set({ scaleY: 0, originY: 1 })
      await controls.start({ scaleY: 1, transition: { duration: 0.5, ease } })
      if (cancelled) return
      controls.set({ originY: 0 })
      await controls.start({ scaleY: 0, transition: { duration: 0.7, ease } })
    })()
    return () => { cancelled = true }
  }, [routeKey, reduced, controls])

  return (
    <motion.div aria-hidden="true" initial={{ scaleY: 0, originY: 1 }} animate={controls} className="pointer-events-none fixed inset-0 z-[80] bg-navy">
      <div className="absolute inset-x-0 top-0 h-px bg-gold" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold" />
    </motion.div>
  )
}
