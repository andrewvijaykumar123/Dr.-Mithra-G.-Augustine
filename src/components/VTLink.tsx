import { forwardRef } from 'react'
import type { ComponentProps, MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'

export const supportsViewTransitions = () => typeof document !== 'undefined' && 'startViewTransition' in document

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs a DOM-updating callback inside the native View Transitions API when available, otherwise immediately.
export function withViewTransition(update: () => void) {
  if (!supportsViewTransitions() || reducedMotion()) {
    update()
    return
  }
  document.startViewTransition(() => flushSync(update))
}

export function useAnimatedNavigate() {
  const navigate = useNavigate()
  return (to: string) => withViewTransition(() => navigate(to))
}

export const VTLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(function VTLink({ onClick, to, ...rest }, ref) {
  const go = useAnimatedNavigate()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank') return
    if (!supportsViewTransitions()) return
    e.preventDefault()
    go(typeof to === 'string' ? to : String((to as { pathname?: string }).pathname ?? '/'))
  }
  return <Link ref={ref} to={to} onClick={handle} {...rest} />
})
