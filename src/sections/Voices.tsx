import { useState } from 'react'
import { Quote as QuoteIcon } from 'lucide-react'
import { Section, SourceRefs } from '../components/Section'
import { tributes } from '../data/tributes'
import { quotes } from '../data/quotes'
import type { Tribute } from '../types/content'
import { Reveal } from '../lib/motion'
import { useGoToSection } from '../components/Chrome'

const groups: Tribute['category'][] = ['Students', 'Colleagues', 'Alumni', 'Friends', 'Family', 'Institutional Leaders']

export function Voices() {
  const [cat, setCat] = useState<string>('All')
  const go = useGoToSection()
  const shown = tributes.filter((t) => cat === 'All' || t.category === cat)
  const empty = groups.filter((g) => !tributes.some((t) => t.category === g))

  return (
    <Section id="voices" eyebrow="Chapter seven" title="Voices of gratitude" intro="Only authentic, attributable remembrances appear here, each with its source. Nothing is invented or composited.">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tributes">
        {['All', ...groups].map((g) => (
          <button key={g} type="button" aria-pressed={cat === g} onClick={() => setCat(g)} className={`min-h-10 border px-3 text-sm ${cat === g ? 'border-forest bg-forest text-ivory' : 'border-charcoal/25 hover:border-forest'}`}>
            {g}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {shown.map((t, i) => (
          <li key={t.id}>
            <Reveal delay={(i % 2) * 0.1} className="h-full">
              <figure className="h-full border border-charcoal/10 bg-white/60 p-7">
                <QuoteIcon aria-hidden="true" className="text-gold-deep" />
                <blockquote className="mt-4 font-serif text-lg italic leading-relaxed">{t.text}</blockquote>
                <figcaption className="mt-5 text-sm">
                  <strong>{t.author}</strong> · {t.role} <span className="text-charcoal/70">({t.category})</span>
                  <SourceRefs ids={[t.sourceId]} />
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
        {shown.length === 0 && <li className="text-charcoal/80">No published tributes in this category yet.</li>}
      </ul>
      <div className="mt-10 border border-dashed border-gold-deep p-7">
        <h3 className="display text-3xl text-forest">Add your voice</h3>
        <p className="mt-2 max-w-prose">
          We are still seeking authentic tributes from {empty.length ? empty.join(', ').toLowerCase() : 'students, colleagues and friends'}. Memories are reviewed before they are
          published, and only with the author’s permission.
        </p>
        <button type="button" onClick={() => go('share')} className="mt-4 bg-forest px-5 py-3 text-ivory hover:bg-navy">Share a memory</button>
      </div>
    </Section>
  )
}

export function Words() {
  return (
    <Section id="words" tone="navy" eyebrow="Chapter eight" title="His words and philosophy" intro="Each entry is labelled by its kind, so that no one’s words are attributed to him by mistake.">
      <p className="mb-8 border-l-2 border-gold pl-4 text-ivory/85">
        <strong className="text-gold">Note:</strong> no verified, verbatim quotation of Dr. Augustine has yet been located. If you know of a recorded speech, interview or publication,
        please send the source.
      </p>
      <ul className="grid gap-6 md:grid-cols-3">
        {quotes.map((q) => (
          <li key={q.id}>
            <Reveal className="h-full">
              <figure className="flex h-full flex-col border border-ivory/15 p-7">
                <p className="eyebrow text-gold">{q.kind}</p>
                <blockquote className="display mt-4 flex-1 text-2xl italic leading-snug">“{q.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-ivory/80">
                  <strong>{q.attributedTo}</strong>
                  <span className="mt-2 block">{q.context}</span>
                  <SourceRefs ids={[q.sourceId]} dark />
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
