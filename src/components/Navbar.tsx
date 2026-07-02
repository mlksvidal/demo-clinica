import { useState, useEffect, useRef } from 'react'
import { Menu, X, Cross } from 'lucide-react'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

const navLinks = [
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Turnos', href: '#turnos' },
  { label: 'Obras Sociales', href: '#obras-sociales' },
  { label: 'Contacto', href: '#contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollTo } = useSmoothScroll()
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Focus trap for drawer
  useEffect(() => {
    if (!open) return

    const drawer = drawerRef.current
    if (!drawer) return

    // Move focus to close button
    setTimeout(() => closeButtonRef.current?.focus(), 100)

    const focusableSelector = [
      'a[href]', 'button:not([disabled])', 'input:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',')

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setTimeout(() => openButtonRef.current?.focus(), 100)
        return
      }
      if (e.key !== 'Tab') return

      const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(focusableSelector))
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  // Prevent body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleNavClick = (href: string) => {
    setOpen(false)
    setTimeout(() => scrollTo(href, { offset: -72 }), 300)
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Saltar al contenido</a>

      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 'var(--z-sticky)',
          transition: 'background var(--dur-mid) var(--ease-smooth), border-color var(--dur-mid)',
        }}
        className={scrolled ? 'glass' : ''}
      >
        <div className="wrap" style={{ height: 'var(--nav-height)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <a
            href="#"
            aria-label="Médica Austral — inicio"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            onClick={(e) => { e.preventDefault(); scrollTo(0) }}
          >
            <span style={{ display: 'flex', alignItems: 'center', color: 'var(--color-process)' }}>
              <Cross size={22} strokeWidth={2} aria-hidden="true" />
            </span>
            <span style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: 'var(--t-lg)', letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
              Médica<span style={{ color: 'var(--color-process)' }}>Austral</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Navegación principal" style={{ display: 'none' }} className="md:flex" role="navigation">
            <ul style={{ display: 'flex', gap: 'var(--s-md)', listStyle: 'none', alignItems: 'center' }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-sm)',
                      fontWeight: 500,
                      color: 'var(--color-muted)',
                      transition: 'color var(--dur-fast)',
                      padding: '0.25rem 0',
                      borderBottom: '1px solid transparent',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--color-text)'
                      ;(e.currentTarget as HTMLElement).style.borderBottomColor = 'var(--color-process)'
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)'
                      ;(e.currentTarget as HTMLElement).style.borderBottomColor = 'transparent'
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA desktop */}
          <a
            href="#turnos"
            onClick={(e) => { e.preventDefault(); handleNavClick('#turnos') }}
            style={{ display: 'none' }}
            className="md:flex"
            aria-label="Pedir turno online"
          >
            <span style={{
              fontFamily: 'var(--font)',
              fontWeight: 600,
              fontSize: 'var(--t-sm)',
              background: 'var(--color-process)',
              color: '#fff',
              padding: '0.6rem 1.25rem',
              borderRadius: 'var(--pill)',
              transition: 'opacity var(--dur-fast)',
              whiteSpace: 'nowrap',
            }}>
              Pedir turno
            </span>
          </a>

          {/* Hamburger */}
          <button
            ref={openButtonRef}
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text)',
              padding: '0.5rem',
              minHeight: '44px',
              minWidth: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className="md:hidden"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile drawer backdrop */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(3, 3, 8, 0.72)',
            zIndex: 'var(--z-overlay)',
            backdropFilter: 'blur(4px)',
          }}
        />
      )}

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: 'min(80vw, 320px)',
          background: 'var(--color-surface)',
          borderRight: '1px solid var(--color-border)',
          zIndex: 'var(--z-modal)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--s-lg)',
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s var(--ease-smooth)',
          overflowY: 'auto',
        }}
      >
        {/* Drawer header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, fontSize: 'var(--t-lg)', color: 'var(--color-text)' }}>
            Médica<span style={{ color: 'var(--color-process)' }}>Austral</span>
          </span>
          <button
            ref={closeButtonRef}
            aria-label="Cerrar menú"
            onClick={() => { setOpen(false); setTimeout(() => openButtonRef.current?.focus(), 100) }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text)',
              padding: '0.5rem',
              minHeight: '44px',
              minWidth: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {/* Drawer links */}
        <nav aria-label="Menú mobile">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.875rem 1rem',
                    borderRadius: 'var(--radius-nav)',
                    fontFamily: 'var(--font-sec)',
                    fontWeight: 500,
                    fontSize: 'var(--t-base)',
                    color: 'var(--color-text)',
                    transition: 'background var(--dur-fast)',
                    minHeight: '44px',
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = 'var(--color-border)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA mobile */}
        <a
          href="#turnos"
          onClick={(e) => { e.preventDefault(); handleNavClick('#turnos') }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--color-process)',
            color: '#fff',
            fontWeight: 700,
            fontSize: 'var(--t-base)',
            padding: '1rem',
            borderRadius: 'var(--pill)',
            minHeight: '52px',
          }}
        >
          Pedir turno online
        </a>
      </div>
    </>
  )
}
