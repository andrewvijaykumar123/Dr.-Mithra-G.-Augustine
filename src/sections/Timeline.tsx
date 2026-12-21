import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Section, SourceRefs } from '../components/Section'
import { timeline } from '../data/timeline'
import type { TimelineEvent } from '../types/content'
import { Reveal } from '../lib/motion'
import { useMedia, usePrefersReducedMotion } from '../lib/hooks'
import { scrollToY, useLenis } from '../lib/smooth'

const confidenceLabel = { confirmed: 'Corroborated', reported: 'Reported by one or more sources', disputed: 'Sources disagree' } as const

type ListProps = { open: string | null; setOpen: (id: string | null) => void }

export function Timeline() {
  const reduced = usePrefersReducedMotion()
  const wide = useMedia('(min-width: 1024px)')
  const pinned = wide && !reduced && !document.documentElement.dataset.tv
  const [open, setOpen] = useState<string | null>(null)

  return (
    <Section
      id="timeline"
      tone="navy"
      eyebrow="Chapter two"
      title="A life in milestones"
      intro="Select any milestone to read its detail and see where each fact comes from."
      bleed={pinned}
    >
      {pinned ? <PinnedTimeline open={open} setOpen={setOpen} /> : <VerticalTimeline open={open} setOpen={setOpen} />}
    </Section>
  )
}

function Detail({ e }: { e: TimelineEvent }) {
  return (
    <>
      <p className="text-ivory/85">{e.detail}</p>
      <p className="mt-3 text-xs uppercase tracking-widest text-gold">{confidenceLabel[e.confidence]}</p>
      <SourceRefs ids={e.sourceIds} dark />
    </>
  )
}

function VerticalTimeline({ open, setOpen }: ListProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })

  return (
    <div ref={ref} className="relative mx-auto max-w-3xl pl-8 sm:pl-12">
      <div aria-hidden="true" className="absolute bottom-0 left-2 top-0 w-px bg-ivory/15 sm:left-4" />
      <motion.div aria-hidden="true" className="absolute left-2 top-0 w-px origin-top bg-gold sm:left-4" style={{ scaleY: scrollYProgress, height: '100%' }} />
      <ol className="space-y-8">
        {timeline.map((e) => {
          const isOpen = open === e.id
          return (
            <li key={e.id} className="relative">
              <span aria-hidden="true" className={`absolute -left-[1.85rem] top-6 h-3 w-3 rounded-full border-2 border-gold transition-colors sm:-left-[2.85rem] ${isOpen ? 'bg-gold' : 'bg-navy'}`} />
              <Reveal>
                <div className="glass-soft rounded-sm border border-ivory/10 bg-ivory/[0.03]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`tl-${e.id}`}
                    onClick={() => setOpen(isOpen ? null : e.id)}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span>
                      <span className="eyebrow text-gold">{e.year}</span>
                      <span className="display mt-2 block text-2xl sm:text-3xl">{e.title}</span>
                      <span className="mt-2 block text-ivory/80">{e.summary}</span>
                    </span>
                    <ChevronDown aria-hidden="true" className={`mt-2 shrink-0 text-gold transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div id={`tl-${e.id}`} hidden={!isOpen} className="border-t border-ivory/10 px-5 pb-5 pt-4 sm:px-6">
                    <p className="text-ivory/85">{e.detail}</p>
                    <p className="mt-3 text-xs uppercase tracking-widest text-gold">{confidenceLabel[e.confidence]}</p>
                    <SourceRefs ids={e.sourceIds} dark />
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// Desktop: the section pins in place and vertical scrolling carries the cards sideways through time.
function PinnedTimeline({ open, setOpen }: ListProps) {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const cards = useRef<(HTMLLIElement | null)[]>([])
  const lenis = useLenis()
  const [dist, setDist] = useState(0)
  const [idx, setIdx] = useState(0)
  const distMV = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useTransform([scrollYProgress, distMV], ([p, d]: number[]) => -p * d)

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth)
      distMV.set(d)
      setDist(d)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [distMV])

  useMotionValueEvent(scrollYProgress, 'change', (p) => setIdx(Math.round(p * (timeline.length - 1))))

  // Keyboard focus on an off-screen card scrolls the page so the card slides into view.
  const bringIntoView = (i: number) => {
    const li = cards.current[i]
    const o = outer.current
    if (!li || !o) return
    const r = li.getBoundingClientRect()
    if (r.left >= 24 && r.right <= window.innerWidth - 24) return
    const offset = Math.min(Math.max(li.offsetLeft - (window.innerWidth - li.offsetWidth) / 2, 0), dist)
    scrollToY(lenis, o.getBoundingClientRect().top + window.scrollY + offset, true)
  }

  return (
    <div ref={outer} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-clip pt-16">
        <motion.ol ref={track} style={{ x }} className="flex w-max items-start gap-8 px-[8vw] will-change-transform">
          {timeline.map((e, i) => {
            const isOpen = open === e.id
            return (
              <li key={e.id} ref={(el) => { cards.current[i] = el }} onFocusCapture={() => bringIntoView(i)} className="w-[26rem] shrink-0">
                <div className={`glass-soft rounded-sm border bg-ivory/[0.04] transition-colors duration-500 ${i === idx ? 'border-gold/60' : 'border-ivory/10'}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`tl-${e.id}`}
                    onClick={() => setOpen(isOpen ? null : e.id)}
                    className="block w-full p-7 text-left"
                  >
                    <span aria-hidden="true" className="display block text-6xl text-gold/90 [font-variant-numeric:lining-nums]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="eyebrow mt-4 block text-gold">{e.year}</span>
                    <span className="display mt-2 block text-3xl">{e.title}</span>
                    <span className="mt-3 block text-ivory/80">{e.summary}</span>
                    <span className="mt-4 flex items-center gap-1 text-xs uppercase tracking-widest text-gold">
                      {isOpen ? 'Hide detail' : 'Read detail'}
                      <ChevronDown aria-hidden="true" size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  <div id={`tl-${e.id}`} hidden={!isOpen} className="border-t border-ivory/10 px-7 pb-6 pt-4">
                    <Detail e={e} />
                  </div>
                </div>
              </li>
            )
          })}
        </motion.ol>
        <div aria-hidden="true" className="absolute inset-x-[8vw] bottom-10">
          <div className="flex items-baseline justify-between text-xs uppercase tracking-[0.25em] text-gold">
            <span>{timeline[idx].year}</span>
            <span>{String(idx + 1).padStart(2, '0')} / {timeline.length}</span>
          </div>
          <div className="mt-3 h-px bg-ivory/15">
            <motion.div className="h-px origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
          </div>
          <p className="mt-3 text-center text-[0.7rem] tracking-widest text-stone">Keep scrolling to travel through his life</p>
        </div>
      </div>
    </div>
  )
}
