import { useState } from 'react'
import { Section, SourceRefs } from '../components/Section'
import { organizations } from '../data/achievements'

const W = 800
const H = 460
const cx = W / 2
const cy = H / 2

export function Beyond() {
  const [hot, setHot] = useState<string | null>(null)
  const pts = organizations.map((o, i) => {
    const a = (i / organizations.length) * Math.PI * 2 - Math.PI / 2
    return { o, x: cx + Math.cos(a) * 300, y: cy + Math.sin(a) * 175 }
  })

  return (
    <Section
      id="beyond"
      tone="navy"
      eyebrow="Chapter five"
      title="Beyond MCC"
      intro="Appointments and roles recorded in published obituaries. Only relationships found in those sources are shown."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto hidden w-full max-w-4xl md:block" aria-hidden="true">
        {pts.map(({ o, x, y }) => (
          <line
            key={o.id}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#C6A66B"
            strokeOpacity={hot === null || hot === o.id ? 0.75 : 0.15}
            strokeWidth={hot === o.id ? 2 : 1}
            className={hot === o.id ? 'flow' : ''}
          />
        ))}
        <circle cx={cx} cy={cy} r={46} fill="#163D35" stroke="#C6A66B" />
        <text x={cx} y={cy - 2} textAnchor="middle" fill="#F7F3EA" fontSize="15" fontFamily="Cormorant Garamond, serif">Dr. M. G.</text>
        <text x={cx} y={cy + 16} textAnchor="middle" fill="#F7F3EA" fontSize="15" fontFamily="Cormorant Garamond, serif">Augustine</text>
        {pts.map(({ o, x, y }) => (
          <g key={o.id} opacity={hot === null || hot === o.id ? 1 : 0.4}>
            <circle cx={x} cy={y} r={hot === o.id ? 9 : 6} fill={hot === o.id ? '#C6A66B' : '#101B2B'} stroke="#C6A66B" />
            <text x={x} y={y + (y < cy ? -16 : 26)} textAnchor="middle" fill="#F7F3EA" fontSize="13">
              {o.name.split(',')[0].replace(' (Geneva)', '')}
            </text>
          </g>
        ))}
      </svg>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {organizations.map((o) => (
          <li key={o.id}>
            <div
              tabIndex={0}
              onMouseEnter={() => setHot(o.id)}
              onMouseLeave={() => setHot(null)}
              onFocus={() => setHot(o.id)}
              onBlur={() => setHot(null)}
              className="h-full border border-ivory/10 p-5 transition-colors hover:border-gold/60"
            >
              <h3 className="display text-2xl">{o.name}</h3>
              <p className="mt-2 text-ivory/85">{o.role}</p>
              {o.years && <p className="mt-1 text-sm text-gold">{o.years}</p>}
              <SourceRefs ids={o.sourceIds} dark />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
