import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { profile } from '../data/biography'
import { Magnetic, StaggerText, ease } from '../lib/motion'
import { useIntroReady } from '../lib/hooks'
import { useGoToSection } from '../components/Chrome'
import { Particles } from '../components/Particles'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const ready = useIntroReady()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const ringY = useTransform(scrollYProgress, [0, 1], ['0%', '32%'])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 40])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const go = useGoToSection()
  const show = (delay: number, y = 14) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { delay, duration: 1.1, ease },
  })

  return (
    <header ref={ref} id="top" className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy text-ivory">
      <motion.div aria-hidden="true" style={{ y: glowY }} className="hero-glow drift absolute inset-[-6%]" />
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        style={{ y: ringY, rotate: ringRotate }}
        className="pointer-events-none absolute -right-[20%] top-1/2 aspect-square h-[110vh] -translate-y-1/2 text-gold sm:-right-[8%]"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      >
        <motion.circle cx="200" cy="200" r="196" strokeOpacity="0.45" initial={{ pathLength: 0 }} animate={{ pathLength: ready ? 1 : 0 }} transition={{ duration: 3, ease }} />
        <motion.circle cx="200" cy="200" r="150" strokeOpacity="0.3" initial={{ pathLength: 0 }} animate={{ pathLength: ready ? 1 : 0 }} transition={{ duration: 3.4, delay: 0.3, ease }} />
        <motion.circle cx="200" cy="200" r="104" strokeOpacity="0.2" strokeDasharray="2 6" initial={{ pathLength: 0 }} animate={{ pathLength: ready ? 1 : 0 }} transition={{ duration: 3.8, delay: 0.6, ease }} />
      </motion.svg>
      <Particles />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy to-transparent" />
      <motion.div style={{ opacity: fade, y: textY }} className="relative z-10 mx-auto max-w-5xl px-5 py-32 text-center sm:px-8">
        <motion.p {...show(0.1, 0)} className="eyebrow text-gold">
          A digital tribute
        </motion.p>
        <h1 className="display mt-8 text-5xl uppercase tracking-[0.06em] sm:text-7xl md:text-8xl">
          <StaggerText text="Dr. Mithra G. Augustine" play={ready} />
        </h1>
        <motion.p {...show(1.0)} className="mt-8 font-serif text-xl italic text-gold sm:text-2xl">
          {profile.tagline}
        </motion.p>
        <motion.div {...show(1.4, 0)}>
          <div className="gold-rule mx-auto mt-8" />
          <p className="mt-6 tracking-[0.2em] text-ivory/90">
            <time dateTime="1930-06-25">25 June 1930</time> – <time dateTime="2025-02-18">18 February 2025</time>
          </p>
          <p className="mt-2 text-xs text-stone">Published sources differ on his birth year; see the timeline.</p>
          <p className="display mt-8 text-2xl text-ivory/90 sm:text-3xl">{profile.roles.join('. ')}.</p>
        </motion.div>
      </motion.div>
      <div className="absolute bottom-[calc(1.5rem+var(--curve))] left-1/2 z-10 -translate-x-1/2">
        <Magnetic strength={0.35}>
          <button type="button" onClick={() => go('story')} aria-label="Scroll to the story" className="grid place-items-center gap-1 px-4 py-2 text-gold">
            <span className="eyebrow text-[0.65rem]">Begin</span>
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}>
              <ChevronDown />
            </motion.span>
          </button>
        </Magnetic>
      </div>
    </header>
  )
}
