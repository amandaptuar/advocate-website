import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 24px',
            textAlign: 'center',
            fontFamily: 'var(--sans)',
          }}
        >
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f1f4b', marginBottom: 10 }}>
            Something went wrong
          </h1>
          <p style={{ color: '#4b5563', maxWidth: 440, marginBottom: 22 }}>
            An unexpected display error occurred. Please reload the page or contact Adv. Viveak Wankhade at +91 74997 68417.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 28px',
              borderRadius: '999px',
              border: 'none',
              background: '#ff9900',
              color: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
