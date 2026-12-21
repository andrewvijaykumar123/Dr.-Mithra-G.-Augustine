import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Section, SourceRefs } from '../components/Section'
import { achievements } from '../data/achievements'
import { Reveal } from '../lib/motion'

export function Transforming() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <Section
      id="transforming"
      eyebrow="Chapter four"
      title="Transforming an institution"
      intro="Documented contributions from his years as Principal. Open any card for the detail and its sources."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const isOpen = open === a.id
          return (
            <li key={a.id}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className={`h-full border bg-white/60 transition-all hover:-translate-y-1 hover:shadow-xl ${isOpen ? 'border-gold-deep' : 'border-charcoal/10'}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`ach-${a.id}`}
                    onClick={() => setOpen(isOpen ? null : a.id)}
                    className="flex w-full flex-col p-6 text-left"
                  >
                    <span className="flex items-center justify-between text-gold-deep">
                      <span className="eyebrow">0{i + 1}</span>
                      <Plus aria-hidden="true" size={20} className={`transition-transform ${isOpen ? 'rotate-45' : ''}`} />
                    </span>
                    <span className="display mt-4 text-3xl text-forest">{a.title}</span>
                    <span className="mt-3 text-charcoal/80">{a.summary}</span>
                  </button>
                  <div id={`ach-${a.id}`} hidden={!isOpen} className="border-t border-charcoal/10 px-6 pb-6 pt-4">
                    <p className="text-charcoal/90">{a.detail}</p>
                    <SourceRefs ids={a.sourceIds} />
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
