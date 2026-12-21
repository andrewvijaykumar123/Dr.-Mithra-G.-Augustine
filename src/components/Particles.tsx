import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../lib/hooks'

type P = { x: number; y: number; r: number; vy: number; vx: number; phase: number; a: number }

// Slow, drifting motes of gold light. Pauses when off-screen or the tab is hidden.
export function Particles({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (reduced || !canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, onScreen = true
    let motes: P[] = []
    // One pre-rendered soft glow sprite is far cheaper than per-particle shadowBlur.
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 32
    const sctx = sprite.getContext('2d')!
    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, 'rgba(236, 206, 140, 1)')
    grad.addColorStop(0.25, 'rgba(214, 186, 128, 0.55)')
    grad.addColorStop(1, 'rgba(198, 166, 107, 0)')
    sctx.fillStyle = grad
    sctx.fillRect(0, 0, 32, 32)

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 640 ? 32 : 70
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.08 + Math.random() * 0.28,
        vx: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        a: 0.25 + Math.random() * 0.55,
      }))
    }

    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const m of motes) {
        m.y -= m.vy
        m.x += m.vx + Math.sin(t / 2400 + m.phase) * 0.12
        if (m.y < -4) { m.y = h + 4; m.x = Math.random() * w }
        const alpha = m.a * (0.55 + 0.45 * Math.sin(t / 900 + m.phase))
        ctx.globalAlpha = alpha
        const s = m.r * 7
        ctx.drawImage(sprite, m.x - s / 2, m.y - s / 2, s, s)
      }
      raf = requestAnimationFrame(frame)
    }
    const start = () => { if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame) }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    resize()
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) start(); else stop() })
    io.observe(canvas)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const vis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', vis)
    start()
    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
