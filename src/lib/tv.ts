const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),summary,[role="tab"],[tabindex]:not([tabindex="-1"])'
const TV_UA = /smart-?tv|tizen|web0s|webos|hbbtv|netcast|googletv|android ?tv|crkey|aft[a-z]{1,3}\b|bravia|viera|roku|philipstv|vidaa/i

export function detectTv() {
  if (typeof window === 'undefined') return false
  if (new URLSearchParams(window.location.search).has('tv')) return true
  return TV_UA.test(navigator.userAgent)
}

type Dir = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown'

const visible = (el: HTMLElement) => {
  const r = el.getBoundingClientRect()
  if (r.width === 0 || r.height === 0) return false
  const s = getComputedStyle(el)
  return s.visibility !== 'hidden' && s.display !== 'none'
}

function nearest(from: Element | null, dir: Dir): HTMLElement | null {
  const all = [...document.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el !== from && visible(el) && !el.closest('[inert],[aria-hidden="true"]'))
  const inViewport = (r: DOMRect) => r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth
  const origin = from?.getBoundingClientRect()
  const ox = origin ? origin.left + origin.width / 2 : window.innerWidth / 2
  const oy = origin ? origin.top + origin.height / 2 : 0
  let best: HTMLElement | null = null
  let bestScore = Infinity
  for (const el of all) {
    const r = el.getBoundingClientRect()
    if (!inViewport(r) && origin) continue
    const dx = r.left + r.width / 2 - ox
    const dy = r.top + r.height / 2 - oy
    const along = dir === 'ArrowDown' ? dy : dir === 'ArrowUp' ? -dy : dir === 'ArrowRight' ? dx : -dx
    const across = dir === 'ArrowDown' || dir === 'ArrowUp' ? Math.abs(dx) : Math.abs(dy)
    if (along <= 4) continue
    const score = along + across * 2
    if (score < bestScore) {
      bestScore = score
      best = el
    }
  }
  return best
}

// D-pad / remote-control navigation: arrow keys jump focus to the nearest control in that direction.
// Falls through to normal scrolling when nothing focusable lies that way.
export function enableSpatialNavigation() {
  document.documentElement.dataset.tv = '1'
  const onKey = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
    // Tizen (10009) and webOS (461) "Back" keys behave like Escape.
    if (e.keyCode === 10009 || e.keyCode === 461) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
      return
    }
    if (!e.key.startsWith('Arrow')) return
    const active = document.activeElement
    if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return
    const from = active && active !== document.body ? active : null
    const target = nearest(from, e.key as Dir)
    if (!target) return
    e.preventDefault()
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
  window.addEventListener('keydown', onKey)
  return () => {
    window.removeEventListener('keydown', onKey)
    delete document.documentElement.dataset.tv
  }
}
