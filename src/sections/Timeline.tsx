import { useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Section, SourceRefs } from '../components/Section'
import { timeline } from '../data/timeline'
import { Reveal } from '../lib/motion'

const confidenceLabel = { confirmed: 'Corroborated', reported: 'Reported by one or more sources', disputed: 'Sources disagree' } as const

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const [open, setOpen] = useState<string | null>(null)

  return (
    <Section id="timeline" tone="navy" eyebrow="Chapter two" title="A life in milestones" intro="Select any milestone to read its detail and see where each fact comes from.">
      <div ref={ref} className="relative mx-auto max-w-3xl pl-8 sm:pl-12">
        <div aria-hidden="true" className="absolute bottom-0 left-2 top-0 w-px bg-ivory/15 sm:left-4" />
        <motion.div aria-hidden="true" className="absolute left-2 top-0 w-px origin-top bg-gold sm:left-4" style={{ scaleY: scrollYProgress, height: '100%' }} />
        <ol className="space-y-8">
          {timeline.map((e) => {
            const isOpen = open === e.id
            return (
              <li key={e.id} className="relative">
                <span aria-hidden="true" className={`absolute -left-[1.85rem] top-6 h-3 w-3 rounded-full border-2 border-gold sm:-left-[2.85rem] ${isOpen ? 'bg-gold' : 'bg-navy'}`} />
                <Reveal>
                  <div className="rounded-sm border border-ivory/10 bg-ivory/[0.03]">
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
    </Section>
  )
}
