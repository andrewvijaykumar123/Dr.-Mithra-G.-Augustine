import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUp, Menu, X } from 'lucide-react'

export const navItems = [
  { id: 'story', label: 'Story' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'mcc', label: 'MCC Years' },
  { id: 'transforming', label: 'Impact' },
  { id: 'beyond', label: 'Beyond MCC' },
  { id: 'honours', label: 'Honours' },
  { id: 'photos', label: 'Photos' },
  { id: 'videos', label: 'Videos' },
  { id: 'press', label: 'Press' },
  { id: 'voices', label: 'Voices' },
  { id: 'legacy', label: 'Legacy' },
  { id: 'memorial', label: 'Memorial' },
  { id: 'share', label: 'Share' },
]

export function useGoToSection() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (id: string) => {
    if (pathname !== '/') {
      navigate('/')
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 120)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }
  }
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const go = useGoToSection()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (pathname !== '/') return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navItems.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || pathname !== '/' || open
  const choose = (id: string) => {
    setOpen(false)
    go(id)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'bg-navy/95 backdrop-blur' : 'bg-transparent'}`}>
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="display text-xl tracking-wide text-ivory" onClick={() => window.scrollTo({ top: 0 })}>
          M. G. Augustine
        </Link>
        <ul className="hidden items-center gap-5 xl:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => choose(n.id)}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative py-1 text-sm transition-colors hover:text-gold ${active === n.id ? 'text-gold' : 'text-ivory/80'}`}
              >
                {n.label}
                <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ${active === n.id ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            </li>
          ))}
          <li>
            <Link to="/archive" className="text-sm text-ivory/80 hover:text-gold">Archive</Link>
          </li>
          <li>
            <Link to="/sources" className="text-sm text-ivory/80 hover:text-gold">Sources</Link>
          </li>
        </ul>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-ivory xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="max-h-[80vh] overflow-y-auto border-t border-gold/20 bg-navy px-5 pb-6 xl:hidden">
          <ul className="grid grid-cols-2 gap-1 pt-3">
            {navItems.map((n) => (
              <li key={n.id}>
                <button type="button" onClick={() => choose(n.id)} className="min-h-11 w-full py-2 text-left text-ivory/90 hover:text-gold">
                  {n.label}
                </button>
              </li>
            ))}
            <li><Link to="/archive" onClick={() => setOpen(false)} className="block min-h-11 py-2 text-ivory/90">Archive</Link></li>
            <li><Link to="/sources" onClick={() => setOpen(false)} className="block min-h-11 py-2 text-ivory/90">Sources</Link></li>
          </ul>
        </div>
      )}
    </header>
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-navy text-gold shadow-lg hover:bg-gold hover:text-navy"
    >
      <ArrowUp size={20} />
    </button>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy px-5 py-12 text-center text-sm text-stone sm:px-8">
      <p className="display text-2xl text-ivory">Dr. Mithra G. Augustine</p>
      <p className="mt-2">A Digital Tribute · An independent, non-commercial remembrance.</p>
      <p className="mx-auto mt-4 max-w-2xl">
        All facts are linked to published sources. Photographs and articles remain the property of their publishers and are linked, not
        reproduced. Corrections are welcome through the Share a Memory section.
      </p>
      <p className="display mx-auto mt-6 max-w-3xl text-xl italic leading-snug text-gold sm:text-2xl">
        Lovingly Developed and Deployed by Cornerstone Tech Advisory LLP, in Fond and Grateful Memory of Our Beloved Former Principal of
        Madras Christian College, Dr. Mithra G. Augustine.
      </p>
    </footer>
  )
}
