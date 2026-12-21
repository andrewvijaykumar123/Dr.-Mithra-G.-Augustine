import { Section, SourceRefs } from '../components/Section'
import { VideoCard } from './VideoLibrary'
import { Reveal } from '../lib/motion'
import { Candle } from '../components/Candle'

const legacyPoints = [
  { title: 'The College Archives', text: 'The archives he commissioned as a special unit in 1982 keep the college’s own history within reach of scholars and alumni.', ids: ['mcc-alumni', 'mcc-archives'] },
  { title: 'Academic values', text: 'Integrity in assessment, a contemporary curriculum and learning for staff as well as students remain the lasting ideas associated with his principalship.', ids: ['the-hindu'] },
  { title: 'Endowment lectures', text: 'An endowment lecture of the MSW programme at MCC bears his name, alongside that of Dr Chandran D S Devanesen.', ids: ['yt-lecture'] },
  { title: 'Institutional traditions', text: 'The residential hall system and the idea that an institution is built by students and staff together continue to be remembered by alumni.', ids: ['the-hindu'] },
]

export function Legacy() {
  return (
    <section id="legacy" aria-labelledby="legacy-title" className="relative overflow-hidden bg-gradient-to-b from-ivory to-[#efe6d0] px-5 py-24 on-light sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow text-gold-deep">Chapter nine</p>
          <h2 id="legacy-title" className="display mt-4 text-4xl sm:text-5xl md:text-6xl">The legacy continues</h2>
          <div className="gold-rule mt-6" />
          <p className="prose-read mt-6 text-charcoal/85">A life of teaching is measured in the people who carry it forward. These are the places where his influence is still visible.</p>
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {legacyPoints.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <article className="lift h-full border-l-2 border-gold-deep bg-white/50 p-6">
                  <h3 className="display text-3xl text-forest">{p.title}</h3>
                  <p className="mt-3">{p.text}</p>
                  <SourceRefs ids={p.ids} />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Memorial() {
  return (
    <Section id="memorial" tone="navy" eyebrow="Remembrance" title="Memorial and remembrance">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <Candle />
          <div className="prose-read mt-8 space-y-4 text-ivory/90">
            <p>Dr. Mithra G. Augustine died peacefully in the early hours of 18 February 2025 in Chennai, at the age of 95 as reported.</p>
            <p>
              A funeral service was held at 2 pm on Thursday, 20 February 2025 at Bishop Heber Chapel, Madras Christian College, with burial afterwards at the West Tambaram CSI cemetery.
            </p>
            <p>He is survived by his wife, Beulah Vasantha, and their children, Michael and Melita.</p>
            <p className="font-serif italic text-gold">“We are grateful for his wonderful life.” — his children, as quoted by The Week.</p>
          </div>
          <SourceRefs ids={['the-week', 'matters-india']} dark />
        </Reveal>
        <Reveal>
          <VideoCard id="memorial" />
        </Reveal>
      </div>
    </Section>
  )
}
