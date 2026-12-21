import { ExternalLink } from 'lucide-react'
import { Section } from '../components/Section'
import { sources } from '../data/sources'
import { rightsLabel } from '../lib/config'

export function SourcesList() {
  return (
    <Section
      id="sources"
      tone="navy"
      eyebrow="Transparency"
      title="Sources and acknowledgements"
      intro="Every source reviewed for this site, with its reuse status. Acknowledgements are limited to institutions and people whose contribution is confirmed."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">Source registry</caption>
          <thead>
            <tr className="border-b border-gold/40 text-gold">
              <th scope="col" className="py-3 pr-4">Source</th>
              <th scope="col" className="py-3 pr-4">Publisher</th>
              <th scope="col" className="py-3 pr-4">Date</th>
              <th scope="col" className="py-3 pr-4">Type</th>
              <th scope="col" className="py-3">Rights status</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((s) => (
              <tr key={s.id} className="border-b border-ivory/10 align-top">
                <td className="py-3 pr-4">
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 text-ivory underline underline-offset-2 hover:text-gold">
                    {s.title} <ExternalLink size={12} aria-hidden="true" className="mt-1 shrink-0" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  {s.note && <span className="mt-1 block text-xs text-ivory/70">{s.note}</span>}
                </td>
                <td className="py-3 pr-4">{s.publisher}</td>
                <td className="py-3 pr-4">{s.date ?? '—'}</td>
                <td className="py-3 pr-4">{s.category}</td>
                <td className="py-3">{rightsLabel[s.rightsStatus]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
