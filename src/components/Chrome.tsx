import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { VTLink as Link, useAnimatedNavigate } from './VTLink'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUp, Menu, X } from 'lucide-react'
import { Magnetic, Ornament, ease } from '../lib/motion'
import { scrollToElement, scrollToY, useLenis } from '../lib/smooth'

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
  const navigate = useAnimatedNavigate()
  const { pathname } = useLocation()
  const lenis = useLenis()
  return (id: string) => {
    if (pathname === '/') {
      const el = document.getElementById(id)
      if (el) scrollToElement(lenis, el)
      return
    }
    navigate('/')
    // The home page mounts after the route transition, so wait for the section to exist.
    const started = performance.now()
    const poll = () => {
      const el = document.getElementById(id)
      if (el) scrollToY(lenis, el.getBoundingClientRect().top + window.scrollY - 72, true)
      else if (performance.now() - started < 3000) requestAnimationFrame(poll)
    }
    requestAnimationFrame(poll)
  }
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const go = useGoToSection()
  const lenis = useLenis()
  const { pathname } = useLocation()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 60)
    if (y < 120 || y < prev) setHidden(false)
    else if (y > prev + 4 && y > 400) setHidden(true)
  })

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
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [open, lenis])

  const solid = scrolled || pathname !== '/' || open
  const choose = (id: string) => {
    setOpen(false)
    go(id)
  }

  return (
    <>
    <motion.header
      animate={{ y: hidden && !open ? '-100%' : 0 }}
      transition={{ duration: 0.45, ease }}
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500 ${solid ? 'bg-navy/90 shadow-[0_1px_0_rgba(198,166,107,0.18)] backdrop-blur-md' : 'bg-transparent'}`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="display text-xl tracking-wide text-ivory" onClick={() => { setOpen(false); scrollToY(lenis, 0) }}>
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
                {active === n.id && <motion.span layoutId="nav-underline" transition={{ duration: 0.45, ease }} className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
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
    </motion.header>
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          data-lenis-prevent
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease }}
          className="fixed inset-0 z-40 overflow-y-auto bg-navy px-6 pb-10 pt-24 xl:hidden"
        >
          <ul className="grid gap-1">
            {[...navItems.map((n) => ({ ...n, to: '' })), { id: 'archive', label: 'Archive', to: '/archive' }, { id: 'sources', label: 'Sources', to: '/sources' }].map((n, i) => (
              <motion.li key={n.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04, duration: 0.6, ease }}>
                {n.to ? (
                  <Link to={n.to} onClick={() => setOpen(false)} className="display block min-h-11 border-b border-ivory/10 py-2 text-3xl text-ivory">{n.label}</Link>
                ) : (
                  <button type="button" onClick={() => choose(n.id)} className="display min-h-11 w-full border-b border-ivory/10 py-2 text-left text-3xl text-ivory hover:text-gold">
                    {n.label}
                  </button>
                )}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  const lenis = useLenis()
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 900))
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.35, ease }}
          className="fixed bottom-5 right-5 z-40"
        >
          <Magnetic strength={0.4}>
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => scrollToY(lenis, 0)}
              className="grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-navy text-gold shadow-lg transition-colors hover:bg-gold hover:text-navy"
            >
              <ArrowUp size={20} />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy px-5 py-16 text-center text-sm text-stone sm:px-8">
      <Ornament />
      <p className="display mt-8 text-3xl text-ivory">Dr. Mithra G. Augustine</p>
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
