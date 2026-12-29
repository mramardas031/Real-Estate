import { Component } from 'react'

// Shown in place of a blank screen when something on the page breaks. It uses plain links
// and no animation, so that it works whatever went wrong.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="grid min-h-svh place-items-center bg-ink p-6 text-center text-white">
        <title>Something went wrong | Legacy Residences</title>
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Something went wrong.</h1>
          <p className="mt-4 text-lg text-mist">Please reload the page, or go back to the start.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 font-semibold">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="cursor-pointer rounded-full bg-white px-6 py-3 text-ink"
            >
              Reload
            </button>
            <a href="/" className="rounded-full border border-white/50 px-6 py-3">
              Back to home
            </a>
          </div>
        </div>
      </main>
    )
  }
}
