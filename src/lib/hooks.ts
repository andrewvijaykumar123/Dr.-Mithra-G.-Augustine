import { createContext, useContext, useEffect, useState } from 'react'

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export const usePrefersReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

// True once the intro curtain has finished (or was skipped), so the hero can start its entrance.
export const IntroContext = createContext(true)
export const useIntroReady = () => useContext(IntroContext)
