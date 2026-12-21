import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Section, SourceRefs } from '../components/Section'
import { mccChapters } from '../data/biography'

export function MccYears() {
  const [active, setActive] = useState(mccChapters[0].id)
  const chapter = mccChapters.find((c) => c.id === active) ?? mccChapters[0]
  const idx = mccChapters.indexOf(chapter)

  return (
    <Section
      id="mcc"
      tone="forest"
      eyebrow="Chapter three"
      title="The MCC years"
      intro="Few people know one institution from so many sides. Seven roles, one campus."
    >
      <div className="grid gap-10 md:grid-cols-[16rem_1fr]">
        <div role="tablist" aria-label="Roles at Madras Christian College" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible">
          {mccChapters.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={c.id === active}
              aria-controls={`panel-${c.id}`}
              tabIndex={c.id === active ? 0 : -1}
              onClick={() => setActive(c.id)}
              onKeyDown={(e) => {
                const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
                if (!step) return
                e.preventDefault()
                const next = mccChapters[(i + step + mccChapters.length) % mccChapters.length]
                setActive(next.id)
                document.getElementById(`tab-${next.id}`)?.focus()
              }}
              className={`shrink-0 border-l-2 px-4 py-3 text-left transition-colors ${c.id === active ? 'border-gold bg-black/25 text-gold' : 'border-ivory/15 text-ivory/80 hover:text-ivory'}`}
            >
              <span className="eyebrow block text-[0.65rem]">0{i + 1}</span>
              <span className="display text-xl">{c.title}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${chapter.id}`} aria-labelledby={`tab-${chapter.id}`} tabIndex={0} className="min-h-64">
          <AnimatePresence mode="wait">
            <motion.div key={chapter.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <p className="display text-7xl text-gold/70" aria-hidden="true">0{idx + 1}</p>
              <h3 className="display -mt-4 text-4xl sm:text-5xl">{chapter.title}</h3>
              <p className="prose-read mt-6 text-ivory/90">{chapter.body}</p>
              <SourceRefs ids={chapter.sourceIds} dark />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
