import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { BackToTop, Footer, Nav } from './components/Chrome'
import { ScrollProgress, ease } from './lib/motion'
import { IntroContext } from './lib/hooks'
import { SmoothScroll, scrollToY, useLenis } from './lib/smooth'
import { Intro, shouldPlayIntro } from './components/Intro'
import { Cursor, RouteCurtain } from './components/Effects'
import { PwaUi } from './components/PwaUi'
import { supportsViewTransitions } from './components/VTLink'
import { Hero } from './sections/Hero'
import { Story } from './sections/Story'
import { Timeline } from './sections/Timeline'
import { MccYears } from './sections/MccYears'
import { Transforming } from './sections/Transforming'
import { Beyond } from './sections/Beyond'
import { Honours } from './sections/Honours'
import { PhotoArchive } from './sections/PhotoArchive'
import { VideoLibrary } from './sections/VideoLibrary'
import { PressArchive } from './sections/PressArchive'
import { Voices, Words } from './sections/Voices'
import { Legacy, Memorial } from './sections/Legacy'
import { ShareMemory } from './sections/ShareMemory'
import { SourcesList } from './sections/SourcesList'

const ArchivePage = lazy(() => import('./pages/ArchivePage'))
const SourcesPage = lazy(() => import('./pages/SourcesPage'))

const titles: Record<string, string> = {
  '/': 'Dr. Mithra G. Augustine | A Life That Inspired Generations',
  '/archive': 'Archive: photographs, videos and articles | Dr. Mithra G. Augustine',
  '/sources': 'Sources and media rights | Dr. Mithra G. Augustine',
}

function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Timeline />
      <MccYears />
      <Transforming />
      <Beyond />
      <Honours />
      <PhotoArchive compact />
      <VideoLibrary />
      <PressArchive compact />
      <Voices />
      <Words />
      <Legacy />
      <Memorial />
      <ShareMemory />
      <SourcesList />
    </>
  )
}

function Shell() {
  const location = useLocation()
  const { pathname } = location
  const lenis = useLenis()
  const routeKey = pathname === '/archive' || pathname === '/sources' ? pathname : '/'
  useEffect(() => {
    document.title = titles[pathname] ?? titles['/']
  }, [pathname])

  const nativeTransitions = supportsViewTransitions()
  const first = useRef(true)

  // With native View Transitions the browser animates the swap, so we only need to reset scroll before the new page paints.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (nativeTransitions) scrollToY(lenis, 0, true)
  }, [routeKey, nativeTransitions, lenis])

  // Warm the lazy page chunks so route changes never flash a loading state.
  useEffect(() => {
    const t = setTimeout(() => {
      void import('./pages/ArchivePage')
      void import('./pages/SourcesPage')
    }, 2500)
    return () => clearTimeout(t)
  }, [])

  const routes = (
    <Suspense fallback={<p className="grid min-h-screen place-items-center bg-navy text-ivory">Loading…</p>}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/sources" element={<SourcesPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Suspense>
  )

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <ScrollProgress />
      {!nativeTransitions && <RouteCurtain routeKey={routeKey} />}
      <Cursor />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {nativeTransitions ? (
          routes
        ) : (
          <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollToY(lenis, 0, true)}>
            <motion.div key={routeKey} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }}>
              {routes}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
      <Footer />
      <BackToTop />
      <PwaUi />
    </>
  )
}

export default function App() {
  const [phase, setPhase] = useState<'intro' | 'reveal' | 'done'>(() => (shouldPlayIntro() ? 'intro' : 'done'))
  const reveal = useCallback(() => setPhase((p) => (p === 'intro' ? 'reveal' : p)), [])
  const done = useCallback(() => setPhase('done'), [])

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={phase !== 'intro'}>
        <HashRouter>
          <SmoothScroll>
            <Shell />
          </SmoothScroll>
        </HashRouter>
        {phase !== 'done' && <Intro onReveal={reveal} onDone={done} />}
      </IntroContext.Provider>
    </MotionConfig>
  )
}
