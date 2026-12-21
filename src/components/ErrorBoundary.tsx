import { Component, type ErrorInfo, type ReactNode } from 'react'

// Last line of defence: a graceful screen instead of a blank page if rendering ever throws.
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="grid min-h-screen place-items-center bg-navy px-6 text-center text-ivory">
        <div>
          <p className="display text-4xl">Dr. Mithra G. Augustine</p>
          <p className="mx-auto mt-4 max-w-md text-ivory/80">Something went wrong while showing this page. Please reload to continue.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 rounded-full border border-gold px-6 py-3 text-gold transition-colors hover:bg-gold hover:text-navy"
          >
            Reload
          </button>
        </div>
      </main>
    )
  }
}
