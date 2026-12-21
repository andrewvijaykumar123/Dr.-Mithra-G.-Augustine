import { Section } from '../components/Section'
import { Counter, Ornament, Reveal } from '../lib/motion'
import { mccChapters, storyIntro, storyParagraphs } from '../data/biography'

const stats = [
  { to: 14, suffix: 'th', label: 'Principal of Madras Christian College' },
  { to: 8, suffix: '', label: 'years as Principal, 1981 to 1989' },
  { to: 150, suffix: '', label: 'years of the college marked in 1987' },
  { to: mccChapters.length, suffix: '', label: 'roles held on one campus' },
]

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
      <Ornament className="mt-20" />
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 text-center md:grid-cols-4">
        {stats.map((s) => (
          <Reveal key={s.label} className="flex flex-col-reverse">
            <dt className="mx-auto mt-2 max-w-[14rem] text-sm text-charcoal/75">{s.label}</dt>
            <dd className="display text-6xl text-forest [font-variant-numeric:lining-nums] sm:text-7xl">
              <Counter to={s.to} />
              {s.suffix}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
