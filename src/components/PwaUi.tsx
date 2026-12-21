import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, RefreshCw, WifiOff, X } from 'lucide-react'
import { registerSW } from 'virtual:pwa-register'
import { ease } from '../lib/motion'

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent)

type Toast = { id: 'update' | 'offline-ready' | 'ios'; text: string; action?: { label: string; run: () => void } }

// Registers the service worker, then surfaces update / offline-ready / install / connection state without blocking the page.
export function PwaUi() {
  const [toast, setToast] = useState<Toast | null>(null)
  const [online, setOnline] = useState(() => navigator.onLine)
  const [installEvt, setInstallEvt] = useState<InstallEvent | null>(null)
  const [installed, setInstalled] = useState(() => isStandalone())
  const [applyUpdate, setApplyUpdate] = useState<(() => void) | null>(null)

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const update = registerSW({
      onNeedRefresh() {
        setApplyUpdate(() => () => void update(true))
        setToast({ id: 'update', text: 'A new version is available.', action: { label: 'Refresh', run: () => void update(true) } })
      },
      onOfflineReady() {
        setToast({ id: 'offline-ready', text: 'Ready to read offline.' })
      },
    })
  }, [])

  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    const beforeInstall = (e: Event) => {
      e.preventDefault()
      setInstallEvt(e as InstallEvent)
    }
    const done = () => {
      setInstalled(true)
      setInstallEvt(null)
    }
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    window.addEventListener('beforeinstallprompt', beforeInstall)
    window.addEventListener('appinstalled', done)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
      window.removeEventListener('beforeinstallprompt', beforeInstall)
      window.removeEventListener('appinstalled', done)
    }
  }, [])

  useEffect(() => {
    if (!toast || toast.id === 'update') return
    const t = setTimeout(() => setToast(null), 6000)
    return () => clearTimeout(t)
  }, [toast])

  const install = useCallback(async () => {
    if (installEvt) {
      await installEvt.prompt()
      await installEvt.userChoice
      setInstallEvt(null)
    } else if (isIos()) {
      setToast({ id: 'ios', text: 'To install: tap the Share icon, then “Add to Home Screen”.' })
    }
  }, [installEvt])

  const canInstall = !installed && (installEvt !== null || isIos())

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[75] flex flex-col items-center gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <AnimatePresence>
          {!online && (
            <motion.div
              key="offline"
              role="status"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease }}
              className="pointer-events-auto glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ivory"
            >
              <WifiOff size={16} aria-hidden="true" className="text-gold" />
              You are offline. Saved pages still work; videos and source links need a connection.
            </motion.div>
          )}
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease }}
              className="pointer-events-auto glass flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm text-ivory"
            >
              <span>{toast.text}</span>
              {toast.action && (
                <button type="button" onClick={toast.action.run} className="flex items-center gap-1 rounded-full bg-gold px-3 py-1 font-medium text-navy">
                  <RefreshCw size={14} aria-hidden="true" />
                  {toast.action.label}
                </button>
              )}
              <button type="button" aria-label="Dismiss" onClick={() => setToast(null)} className="grid h-8 w-8 place-items-center rounded-full text-ivory/80 hover:text-gold">
                <X size={16} aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {canInstall && !applyUpdate && (
        <button
          type="button"
          onClick={install}
          className="glass fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1.25rem,env(safe-area-inset-left))] z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-gold transition-colors hover:bg-gold hover:text-navy"
        >
          <Download size={16} aria-hidden="true" />
          Install app
        </button>
      )}
    </>
  )
}
