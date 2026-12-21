import { useMemo, useState } from 'react'
import { VTLink as Link } from '../components/VTLink'
import { ExternalLink, Search } from 'lucide-react'
import { Section } from '../components/Section'
import { articles } from '../data/articles'

export function PressArchive({ compact = false }: { compact?: boolean }) {
  const [q, setQ] = useState('')
  const [pub, setPub] = useState('All')
  const publishers = useMemo(() => ['All', ...new Set(articles.map((a) => a.publisher))], [])

  const shown = articles.filter((a) => {
    const hay = `${a.headline} ${a.publisher} ${a.summary} ${a.category}`.toLowerCase()
    return (pub === 'All' || a.publisher === pub) && hay.includes(q.trim().toLowerCase())
  })

  return (
    <Section id="press" tone="forest" eyebrow="The press archive" title="Articles and tributes" intro="Short original summaries with links to the full articles at their publishers.">
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex-1 basis-64">
          <span className="eyebrow text-gold">Search</span>
          <span className="mt-2 flex items-center gap-2 border border-ivory/30 px-3 focus-within:border-gold">
            <Search aria-hidden="true" size={18} className="text-gold" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search headlines and summaries"
              className="min-h-11 w-full bg-transparent text-ivory placeholder:text-ivory/60 focus:outline-none"
            />
          </span>
        </label>
        <label>
          <span className="eyebrow text-gold">Publisher</span>
          <select value={pub} onChange={(e) => setPub(e.target.value)} className="mt-2 block min-h-11 border border-ivory/30 bg-forest px-2 text-ivory">
            {publishers.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>
      <p role="status" className="mt-4 text-sm text-ivory/80">{shown.length} of {articles.length} articles shown</p>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {shown.map((a) => (
          <li key={a.id}>
            <article className="lift glass-soft flex h-full flex-col border border-ivory/15 p-6">
              <p className="eyebrow text-gold">{a.publisher} · {a.category}</p>
              <h3 className="display mt-3 text-2xl leading-tight">{a.headline}</h3>
              <p className="mt-3 flex-1 text-ivory/85">{a.summary}</p>
              <p className="mt-4 text-sm text-ivory/70"><time dateTime={a.date}>{a.date}</time></p>
              <a href={a.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-gold underline underline-offset-2">
                Read at {a.publisher} <ExternalLink size={13} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </article>
          </li>
        ))}
      </ul>
      {compact && <p className="mt-8"><Link to="/archive" className="text-gold underline underline-offset-4">Open the full archive →</Link></p>}
    </Section>
  )
}
