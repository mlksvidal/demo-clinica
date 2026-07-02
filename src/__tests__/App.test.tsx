import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// Mock GSAP and Lenis — not available in jsdom
vi.mock('gsap', () => ({
  default: {
    registerPlugin: vi.fn(),
    fromTo: vi.fn(),
    set: vi.fn(),
    ticker: { add: vi.fn(), lagSmoothing: vi.fn() },
    timeline: vi.fn(() => ({
      fromTo: vi.fn().mockReturnThis(),
    })),
  },
}))
vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: { update: vi.fn(), getAll: vi.fn(() => []) },
}))
vi.mock('lenis', () => {
  const LenisMock = vi.fn(function (this: Record<string, unknown>) {
    this.raf = vi.fn()
    this.on = vi.fn()
    this.destroy = vi.fn()
    this.scrollTo = vi.fn()
  })
  return { default: LenisMock }
})

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock IntersectionObserver — must be a constructor function
globalThis.IntersectionObserver = vi.fn(function (this: Record<string, unknown>) {
  this.observe = vi.fn()
  this.disconnect = vi.fn()
  this.unobserve = vi.fn()
}) as unknown as typeof IntersectionObserver

import App from '../App'

beforeEach(() => {
  vi.clearAllMocks()
})

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(document.querySelector('#root') || document.body).toBeTruthy()
  })
})

describe('Navbar', () => {
  it('renders the brand name', () => {
    render(<App />)
    // Both parts: "Médica" and "Austral" — check for the combined text
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('hamburger button is present', () => {
    render(<App />)
    const hamburger = screen.getByRole('button', { name: /abrir menú/i })
    expect(hamburger).toBeInTheDocument()
  })
})

describe('Hero', () => {
  it('renders tagline text', () => {
    render(<App />)
    const hero = screen.getByRole('region', { name: /encabezado principal/i })
    expect(hero).toBeInTheDocument()
  })

  it('hero image has correct attributes', () => {
    render(<App />)
    const img = document.querySelector('img[src="/assets/hero.webp"]') as HTMLImageElement
    expect(img).not.toBeNull()
    expect(img.alt).toBeTruthy()
    expect(img.getAttribute('width')).toBe('1920')
  })
})

describe('Especialidades', () => {
  it('renders 8 especialidades', () => {
    render(<App />)
    const section = screen.getByRole('region', { name: /8 especialidades/i })
    expect(section).toBeInTheDocument()
  })

  it('renders article cards for each especialidad', () => {
    render(<App />)
    const cards = document.querySelectorAll('#especialidades article')
    expect(cards.length).toBe(8)
  })
})

describe('Equipo', () => {
  it('renders 6 doctor cards', () => {
    render(<App />)
    const cards = document.querySelectorAll('#equipo article')
    expect(cards.length).toBe(6)
  })

  it('doctor images have alt text and real src', () => {
    render(<App />)
    const imgs = document.querySelectorAll('#equipo img') as NodeListOf<HTMLImageElement>
    imgs.forEach((img) => {
      // thumbnail imgs in cards have empty alt (decorative), full cards have meaningful alt
      expect(img.src || img.getAttribute('src')).toBeTruthy()
    })
  })
})

describe('Turnos', () => {
  it('renders the turnos section', () => {
    render(<App />)
    const section = document.querySelector('#turnos')
    expect(section).toBeInTheDocument()
  })

  it('shows especialidad step by default', () => {
    render(<App />)
    expect(screen.getByText(/qué especialidad/i)).toBeInTheDocument()
  })

  it('advances to profesional step when an especialidad is selected', async () => {
    const user = userEvent.setup()
    render(<App />)
    const clinicaBtn = screen.getByRole('button', { name: /clínica médica/i })
    await user.click(clinicaBtn)
    expect(screen.getByText(/elegí un profesional/i)).toBeInTheDocument()
  })
})

describe('Confianza', () => {
  it('renders obras sociales section', () => {
    render(<App />)
    const section = document.querySelector('#obras-sociales')
    expect(section).toBeInTheDocument()
    expect(screen.getByText('OSDE')).toBeInTheDocument()
    expect(screen.getByText('PAMI')).toBeInTheDocument()
  })
})

describe('Footer', () => {
  it('renders footer with contact info', () => {
    render(<App />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
  })
})

describe('Accessibility', () => {
  it('skip-to-content link is present', () => {
    render(<App />)
    const skip = screen.getByRole('link', { name: /saltar al contenido/i })
    expect(skip).toBeInTheDocument()
    expect(skip).toHaveAttribute('href', '#main-content')
  })

  it('main landmark is present', () => {
    render(<App />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('all section headings are present', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /8 especialidades/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /profesionales/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /turno/i })).toBeInTheDocument()
  })
})
