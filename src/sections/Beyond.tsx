import { useState } from 'react'
import { motion } from 'motion/react'
import { Section, SourceRefs } from '../components/Section'
import { organizations } from '../data/achievements'
import { ease } from '../lib/motion'
import { usePrefersReducedMotion } from '../lib/hooks'

const W = 1000
const H = 600
const cx = W / 2
const cy = H / 2
const RX = 330
const RY = 200
const GOLD = '#C6A66B'

// Break a long name into at most two balanced lines so it never runs off the drawing.
function wrap(name: string, max = 24): string[] {
  if (name.length <= max) return [name]
  const words = name.split(' ')
  let best = [name, '']
  let diff = Infinity
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ')
    const b = words.slice(i).join(' ')
    const d = Math.abs(a.length - b.length)
    if (d < diff) {
      diff = d
      best = [a, b]
    }
  }
  return best
}

export function Beyond() {
  const [hot, setHot] = useState<string | null>(null)
  const reduced = usePrefersReducedMotion()

  const pts = organizations.map((o, i) => {
    const a = (i / organizations.length) * Math.PI * 2 - Math.PI / 2
    const x = cx + Math.cos(a) * RX
    const y = cy + Math.sin(a) * RY
    const side: 'start' | 'end' | 'middle' = Math.abs(x - cx) < 40 ? 'middle' : x > cx ? 'start' : 'end'
    return { o, x, y, side, label: wrap(o.name.split(',')[0].replace(' (Geneva)', '')) }
  })

  return (
    <Section
      id="beyond"
      tone="navy"
      eyebrow="Chapter five"
      title="Beyond MCC"
      intro="Appointments and roles recorded in published obituaries. Only relationships found in those sources are shown."
    >
      <motion.svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto hidden w-full max-w-5xl overflow-visible md:block"
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-15% 0px' }}
      >
        <defs>
          <radialGradient id="beyond-core" cx="50%" cy="40%" r="70%">
            <stop offset="0" stopColor="#24604f" />
            <stop offset="1" stopColor="#163D35" />
          </radialGradient>
          <radialGradient id="beyond-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={GOLD} stopOpacity="0.35" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orbit rings: two draw in, one slowly rotates */}
        <motion.ellipse cx={cx} cy={cy} rx={RX} ry={RY} fill="none" stroke={GOLD} strokeOpacity="0.2" strokeDasharray="2 7" variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 2.4, ease } } }} />
        <motion.ellipse cx={cx} cy={cy} rx={RX * 0.58} ry={RY * 0.58} fill="none" stroke={GOLD} strokeOpacity="0.14" variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 2, delay: 0.3, ease } } }} />
        <g className="orbit" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <ellipse cx={cx} cy={cy} rx={RX * 0.78} ry={RY * 0.78} fill="none" stroke={GOLD} strokeOpacity="0.16" strokeDasharray="1 12" strokeLinecap="round" />
          <circle cx={cx + RX * 0.78} cy={cy} r="3" fill={GOLD} fillOpacity="0.8" />
        </g>

        {/* Connections */}
        {pts.map(({ o, x, y }, i) => {
          const active = hot === null || hot === o.id
          return (
            <g key={o.id}>
              <motion.line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={GOLD}
                animate={{ strokeOpacity: active ? 0.7 : 0.12, strokeWidth: hot === o.id ? 2 : 1 }}
                variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.2, delay: 0.5 + i * 0.12, ease } } }}
              />
              {!reduced && (
                <circle r={hot === o.id ? 3.5 : 2.4} fill="#F7F3EA" opacity={active ? 0.95 : 0.15}>
                  <animateMotion dur={`${3.2 + (i % 3) * 0.7}s`} begin={`${1.6 + i * 0.35}s`} repeatCount="indefinite" path={`M${cx} ${cy} L${x} ${y}`} />
                </circle>
              )}
            </g>
          )
        })}

        {/* Centre */}
        <circle cx={cx} cy={cy} r="95" fill="url(#beyond-halo)" />
        {!reduced &&
          [0, 1].map((k) => (
            <motion.circle
              key={k}
              cx={cx}
              cy={cy}
              r={52}
              fill="none"
              stroke={GOLD}
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: [1, 1.9], opacity: [0.55, 0] }}
              transition={{ duration: 3.6, delay: 1 + k * 1.8, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            />
          ))}
        <motion.g variants={{ hidden: { scale: 0.6, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.9, ease } } }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r="52" fill="url(#beyond-core)" stroke={GOLD} strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="46" fill="none" stroke={GOLD} strokeOpacity="0.35" />
          <text x={cx} y={cy - 2} textAnchor="middle" fill="#F7F3EA" fontSize="18" fontFamily="Cormorant Garamond, serif">Dr. M. G.</text>
          <text x={cx} y={cy + 18} textAnchor="middle" fill="#F7F3EA" fontSize="18" fontFamily="Cormorant Garamond, serif">Augustine</text>
        </motion.g>

        {/* Organisations */}
        {pts.map(({ o, x, y, side, label }, i) => {
          const isHot = hot === o.id
          const dx = side === 'start' ? 22 : side === 'end' ? -22 : 0
          const baseY = side === 'middle' ? (y < cy ? -(18 + (label.length - 1) * 17) : 32) : 5 - ((label.length - 1) * 17) / 2
          return (
            <motion.g
              key={o.id}
              onMouseEnter={() => setHot(o.id)}
              onMouseLeave={() => setHot(null)}
              style={{ cursor: 'default' }}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 1 + i * 0.12, ease } } }}
            >
              <motion.g animate={reduced ? undefined : { y: [0, -4, 0] }} transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} opacity={hot === null || isHot ? 1 : 0.4}>
                {isHot && <circle cx={x} cy={y} r="18" fill={GOLD} fillOpacity="0.18" />}
                <motion.circle cx={x} cy={y} animate={{ r: isHot ? 10 : 7, fill: isHot ? GOLD : '#101B2B' }} transition={{ duration: 0.35, ease }} stroke={GOLD} strokeWidth="1.2" />
                {!isHot && <circle cx={x} cy={y} r="2" fill={GOLD} />}
                <text x={x + dx} y={y + baseY} textAnchor={side} fill={isHot ? GOLD : '#F7F3EA'} fontSize="16" fontWeight="500" style={{ transition: 'fill 0.3s' }}>
                  {label.map((line, k) => (
                    <tspan key={k} x={x + dx} dy={k === 0 ? 0 : 19}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </motion.g>
            </motion.g>
          )
        })}
      </motion.svg>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {organizations.map((o) => (
          <li key={o.id}>
            <div
              tabIndex={0}
              onMouseEnter={() => setHot(o.id)}
              onMouseLeave={() => setHot(null)}
              onFocus={() => setHot(o.id)}
              onBlur={() => setHot(null)}
              className={`lift glass-soft h-full border p-5 transition-colors ${hot === o.id ? 'border-gold/70' : 'border-ivory/10'}`}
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
