import { useMemo, useState } from 'react'
import { VTLink as Link } from '../components/VTLink'
import { ExternalLink, ImageOff } from 'lucide-react'
import { Section } from '../components/Section'
import { Lightbox } from '../components/Lightbox'
import { photoCategories, photos, photoSourceCards } from '../data/photos'
import { rightsLabel } from '../lib/config'

export function PhotoArchive({ compact = false }: { compact?: boolean }) {
  const [cat, setCat] = useState('All')
  const [year, setYear] = useState('All')
  const [open, setOpen] = useState<number | null>(null)

  const years = useMemo(() => {
    const ys = [...photos.map((p) => p.date?.slice(0, 4)), ...photoSourceCards.map((c) => c.date?.slice(0, 4))].filter(Boolean) as string[]
    return [...new Set(ys)].sort()
  }, [])
  const match = (c: string, d?: string) => (cat === 'All' || c === cat) && (year === 'All' || d?.startsWith(year))
  const shownPhotos = photos.filter((p) => match(p.category, p.date))
  const shownCards = photoSourceCards.filter((c) => match(c.category, c.date)).slice(0, compact ? 4 : undefined)

  const chip = (active: boolean) =>
    `min-h-10 border px-3 text-sm transition-colors ${active ? 'border-forest bg-forest text-ivory' : 'border-charcoal/25 hover:border-forest'}`

  return (
    <Section
      id="photos"
      eyebrow="The archive"
      title="The photo archive"
      intro="Only photographs with confirmed reuse rights are displayed on this site. Photographs published by newspapers and institutions are linked at their source, never copied."
    >
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        {['All', ...photoCategories].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>
            {c}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm">
          Year
          <select value={year} onChange={(e) => setYear(e.target.value)} className="min-h-10 border border-charcoal/25 bg-white px-2">
            <option>All</option>
            {years.map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
      </div>

      {shownPhotos.length > 0 && (
        <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {shownPhotos.map((p, i) => (
            <li key={p.id} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="w-full transition-opacity group-hover:opacity-90" />
                <span className="mt-2 block text-sm">{p.title}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {photos.length === 0 && (
        <div className="mt-8 flex items-start gap-4 border border-dashed border-charcoal/30 bg-white/50 p-6">
          <ImageOff aria-hidden="true" className="mt-1 shrink-0 text-gold-deep" />
          <p className="max-w-prose">
            <strong>Awaiting cleared photographs.</strong> We will not substitute stock or generated images. If you hold photographs you can share with permission, please use
            “Share a memory” below.
          </p>
        </div>
      )}

      <h3 className="display mt-14 text-3xl text-forest">Photographs published elsewhere</h3>
      {shownCards.length === 0 ? (
        <p className="mt-4 text-charcoal/80">No linked photographs match these filters.</p>
      ) : (
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {shownCards.map((c) => (
            <li key={c.id} className="border border-charcoal/15 bg-white/60 p-5">
              <p className="eyebrow text-gold-deep">{c.category}{c.date ? ` · ${c.date}` : ''}</p>
              <h4 className="display mt-2 text-2xl text-forest">{c.title}</h4>
              <p className="mt-2 text-sm text-charcoal/85">{c.description}</p>
              <p className="mt-3 text-xs text-charcoal/70">{rightsLabel[c.rightsStatus]}</p>
              <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-forest underline underline-offset-2">
                View at {c.sourceName} <ExternalLink size={13} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {compact && (
        <p className="mt-8">
          <Link to="/archive" className="font-medium text-forest underline underline-offset-4">Open the full archive →</Link>
        </p>
      )}
      {open !== null && shownPhotos[open] && <Lightbox photos={shownPhotos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </Section>
  )
}
