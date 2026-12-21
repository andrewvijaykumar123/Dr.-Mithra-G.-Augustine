import { Award } from 'lucide-react'
import { Section, SourceRefs } from '../components/Section'
import { honours } from '../data/achievements'
import { Reveal } from '../lib/motion'

export function Honours() {
  return (
    <Section id="honours" eyebrow="Chapter six" title="Honours and recognition" intro="Recognition recorded in published sources. No certificates or medals are reproduced.">
      <ul className="grid gap-5 sm:grid-cols-2">
        {honours.map((h, i) => (
          <li key={h.id}>
            <Reveal delay={(i % 2) * 0.1} className="h-full">
              <article className="lift h-full border-t-2 border-gold-deep bg-white/60 p-7">
                <Award aria-hidden="true" className="text-gold-deep" />
                <h3 className="display mt-4 text-3xl text-forest">{h.title}</h3>
                <p className="mt-1 text-sm uppercase tracking-widest text-charcoal/70">
                  {h.institution}
                  {h.year ? ` · ${h.year}` : ''}
                </p>
                <p className="mt-4">{h.detail}</p>
                <SourceRefs ids={h.sourceIds} />
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
