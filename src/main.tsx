import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/libre-baskerville/400-italic.css'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary'
import { detectTv, enableSpatialNavigation } from './lib/tv'

if (detectTv()) enableSpatialNavigation()

// Wait briefly for the display fonts so the hero never reflows (layout shift) when they swap in.
const fontsReady = Promise.race([
  Promise.all([document.fonts.load('500 1em "Cormorant Garamond"'), document.fonts.load('400 1em "Inter Variable"')]),
  new Promise((resolve) => setTimeout(resolve, 1500)),
]).catch(() => undefined)

void fontsReady.then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  ),
)
