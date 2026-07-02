import { Component, type ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '100svh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-bg)',
            color: 'var(--color-text)',
            fontFamily: 'var(--font)',
            gap: '1.5rem',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-xs)',
            color: 'var(--color-process)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            error · estado inesperado
          </div>
          <h1 style={{ fontSize: 'var(--t-xl)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Algo salió mal
          </h1>
          <p style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-sec)', maxWidth: '400px' }}>
            No pudimos cargar la página. Recargá para intentar nuevamente.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              background: 'var(--color-process)',
              color: '#fff',
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-sm)',
              padding: '0.875rem 2rem',
              borderRadius: 'var(--pill)',
              border: 'none',
              cursor: 'pointer',
              minHeight: '52px',
            }}
          >
            Reintentar
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
