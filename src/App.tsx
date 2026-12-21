import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { BackToTop, Footer, Nav } from './components/Chrome'
import { ScrollProgress } from './lib/motion'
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
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = titles[pathname] ?? titles['/']
    if (pathname !== '/') window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <ScrollProgress />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<p className="grid min-h-screen place-items-center bg-navy text-ivory">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archive" element={<ArchivePage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <Shell />
      </HashRouter>
    </MotionConfig>
  )
}
