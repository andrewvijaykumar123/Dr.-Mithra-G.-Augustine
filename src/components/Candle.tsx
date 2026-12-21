// A small, quiet candle: a decorative remembrance. Flicker stops under prefers-reduced-motion.
export function Candle() {
  return (
    <div aria-hidden="true" className="relative mx-auto grid h-40 w-28 place-items-end">
      <div className="candle-glow absolute -top-6 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(236_196_110/0.5),transparent_65%)]" />
      <svg viewBox="0 0 80 120" className="relative h-full w-full">
        <defs>
          <linearGradient id="wax" x1="0" x2="1">
            <stop offset="0" stopColor="#d9cdb0" />
            <stop offset="0.5" stopColor="#f7f3ea" />
            <stop offset="1" stopColor="#c9bb99" />
          </linearGradient>
          <radialGradient id="fl" cx="0.5" cy="0.75" r="0.6">
            <stop offset="0" stopColor="#fff6d6" />
            <stop offset="0.45" stopColor="#f3c969" />
            <stop offset="1" stopColor="#d9822b" />
          </radialGradient>
        </defs>
        <rect x="24" y="58" width="32" height="58" rx="3" fill="url(#wax)" />
        <ellipse cx="40" cy="58" rx="16" ry="3.5" fill="#efe6cf" />
        <path d="M40 58 V47" stroke="#2a2a2a" strokeWidth="1.6" strokeLinecap="round" />
        <path className="candle-flame" d="M40 14 C47 26 50 36 40 47 C30 36 33 26 40 14 Z" fill="url(#fl)" />
      </svg>
    </div>
  )
}

