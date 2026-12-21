import { Section } from '../components/Section'
import { Reveal } from '../lib/motion'
import { storyIntro, storyParagraphs } from '../data/biography'

export function Story() {
  return (
    <Section id="story" eyebrow="Chapter one" title="The story of a remarkable life">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <Reveal>
          <p className="display sticky top-28 text-3xl italic leading-snug text-forest sm:text-4xl">{storyIntro}</p>
        </Reveal>
        <div className="space-y-7">
          {storyParagraphs.map((p, i) => (
            <Reveal key={i}>
              <p className={`prose-read ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold-deep' : ''}`}>{p}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="border-l-2 border-gold pl-4 text-sm text-charcoal/70">
              Narrative written for this site from the cited obituaries and MCC sources. Every date appears with its sources in the timeline
              below.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
