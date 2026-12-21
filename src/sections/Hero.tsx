import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { profile } from '../data/biography'
import { StaggerText } from '../lib/motion'
import { useGoToSection } from '../components/Chrome'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const go = useGoToSection()

  return (
    <header ref={ref} id="top" className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy text-ivory">
      <motion.div aria-hidden="true" style={{ y }} className="hero-glow drift absolute inset-[-6%]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy to-transparent" />
      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto max-w-5xl px-5 py-32 text-center sm:px-8">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 1.2 }} className="eyebrow text-gold">
          A digital tribute
        </motion.p>
        <h1 className="display mt-8 text-5xl uppercase tracking-[0.06em] sm:text-7xl md:text-8xl">
          <StaggerText text="Dr. Mithra G. Augustine" />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-8 font-serif text-xl italic text-gold sm:text-2xl"
        >
          {profile.tagline}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}>
          <div className="gold-rule mx-auto mt-8" />
          <p className="mt-6 tracking-[0.2em] text-ivory/90">
            <time dateTime="1930-06-25">25 June 1930</time> – <time dateTime="2025-02-18">18 February 2025</time>
          </p>
          <p className="mt-2 text-xs text-stone">Published sources differ on his birth year; see the timeline.</p>
          <p className="display mt-8 text-2xl text-ivory/90 sm:text-3xl">{profile.roles.join('. ')}.</p>
        </motion.div>
      </motion.div>
      <button
        type="button"
        onClick={() => go('story')}
        aria-label="Scroll to the story"
        className="absolute bottom-8 left-1/2 z-10 grid -translate-x-1/2 place-items-center gap-1 text-gold"
      >
        <span className="eyebrow text-[0.65rem]">Begin</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}>
          <ChevronDown />
        </motion.span>
      </button>
    </header>
  )
}
