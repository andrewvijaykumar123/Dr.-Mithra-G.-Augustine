import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import { sourceById } from '../data/sources'
import { Reveal, Rule, StaggerText } from '../lib/motion'

export function Section({
  id,
  eyebrow,
  title,
  tone = 'light',
  children,
  intro,
  bleed = false,
}: {
  id: string
  eyebrow: string
  title: string
  tone?: 'light' | 'navy' | 'forest'
  intro?: string
  bleed?: boolean
  children: ReactNode
}) {
  const dark = tone !== 'light'
  const bg = tone === 'navy' ? 'bg-navy text-ivory' : tone === 'forest' ? 'bg-forest text-ivory' : 'bg-ivory text-charcoal on-light'
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative px-5 py-24 sm:px-8 md:py-32 ${bleed ? 'pb-0 md:pb-0' : ''} ${bg}`}>
      <div className="mx-auto max-w-6xl">
        <div>
          <Reveal><p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-deep'}`}>{eyebrow}</p></Reveal>
          <h2 id={`${id}-title`} className="display mt-4 text-4xl sm:text-5xl md:text-6xl">
            <StaggerText text={title} inView />
          </h2>
          <Rule className="mt-6" />
          {intro && <Reveal delay={0.2}><p className={`prose-read mt-6 ${dark ? 'text-ivory/80' : 'text-charcoal/80'}`}>{intro}</p></Reveal>}
        </div>
        {!bleed && <div className="mt-14">{children}</div>}
      </div>
      {bleed && <div className="-mx-5 mt-14 sm:-mx-8">{children}</div>}
    </section>
  )
}

export function SourceRefs({ ids, dark = false }: { ids: string[]; dark?: boolean }) {
  return (
    <p className={`mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${dark ? 'text-ivory/75' : 'text-charcoal/70'}`}>
      <span className="uppercase tracking-widest">Sources</span>
      {ids.map((id) => {
        const s = sourceById(id)
        if (!s) return null
        return (
          <a
            key={id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 underline underline-offset-2 ${dark ? 'hover:text-gold' : 'hover:text-forest'}`}
          >
            {s.publisher.replace(/ \(.*\)/, '')}
            <ExternalLink size={11} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )
      })}
    </p>
  )
}
