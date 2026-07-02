import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { gsap, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'
import { clinica, statsConfianza } from '@/data/content'

export function Hero() {
  const { scrollTo } = useSmoothScroll()
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const tl = gsap.timeline({ delay: 0.1 })

    tl.fromTo(
      imgRef.current,
      { opacity: 0, scale: 1.04 },
      { opacity: 1, scale: 1, duration: 1.2, ease: ease.smooth }
    )
    .fromTo(
      headlineRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: dur.reveal, ease: ease.smooth },
      '-=0.7'
    )
    .fromTo(
      subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: ease.smooth },
      '-=0.5'
    )
    .fromTo(
      ctaRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, ease: ease.smooth },
      '-=0.4'
    )
    .fromTo(
      statsRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, ease: ease.smooth },
      '-=0.3'
    )
  }, [])

  return (
    <section
      id="inicio"
      aria-label="Encabezado principal"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'flex-end',
        paddingBottom: 'var(--s-xl)',
        background: 'var(--color-ink-darker)',
        overflow: 'hidden',
      }}
    >
      {/* Blobs difusos de atmósfera — solo transform, aria-hidden */}
      <div className="hero-blob hero-blob--clinic-a" aria-hidden="true" />
      <div className="hero-blob hero-blob--clinic-b" aria-hidden="true" />

      {/* Imagen hero con fallback dark */}
      <div
        ref={imgRef}
        className="img-slot"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
        }}
        aria-hidden="true"
      >
        <img
          src="/assets/hero.webp"
          alt="Instalaciones modernas de Médica Austral — recepción y área de diagnóstico"
          width="1920"
          height="1080"
          loading="eager"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        {/* Overlay */}
        <div
          className="overlay-hero"
          style={{ position: 'absolute', inset: 0 }}
          aria-hidden="true"
        />
        {/* Gradient lateral izquierdo para legibilidad del texto */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(6,6,16,0.85) 0%, rgba(6,6,16,0.20) 60%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Accent line izquierda */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: '20%',
          bottom: '20%',
          width: '3px',
          background: 'linear-gradient(to bottom, transparent, var(--color-process), transparent)',
          opacity: 0.6,
        }}
        aria-hidden="true"
      />

      {/* Contenido */}
      <div className="wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <div style={{ maxWidth: '680px' }}>
          {/* Tag */}
          <div style={{ marginBottom: 'var(--s-md)' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                fontWeight: 400,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-process)',
                background: 'var(--color-process-bg)',
                border: '1px solid var(--color-process-bd)',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--pill)',
              }}
            >
              Centro Médico · San Rafael, Mendoza
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            style={{
              fontFamily: 'var(--font)',
              fontSize: 'var(--t-hero)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: 'var(--color-text-light)',
              marginBottom: 'var(--s-md)',
              opacity: 0,
            }}
          >
            {clinica.tagline.split('.').map((part, i) => (
              <span key={i}>
                {i === 1 ? (
                  <>
                    <br />
                    <span style={{ color: 'var(--color-process)' }}>{part.trim()}.</span>
                  </>
                ) : (
                  part + '.'
                )}
              </span>
            ))}
          </h1>

          {/* Subtítulo */}
          <p
            ref={subRef}
            style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-lg)',
              fontWeight: 400,
              color: 'rgba(228, 228, 242, 0.78)',
              lineHeight: 1.6,
              marginBottom: 'var(--s-lg)',
              maxWidth: '520px',
              opacity: 0,
            }}
          >
            {clinica.descripcion}
          </p>

          {/* CTAs */}
          <div
            ref={ctaRef}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-sm)', opacity: 0 }}
          >
            <a
              href="#turnos"
              onClick={(e) => { e.preventDefault(); scrollTo('#turnos', { offset: -72 }) }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'var(--color-process)',
                color: '#fff',
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-base)',
                padding: '0.9rem 2rem',
                borderRadius: 'var(--pill)',
                transition: 'opacity var(--dur-fast)',
                minHeight: '52px',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.opacity = '0.88'}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.opacity = '1'}
            >
              Pedir turno online
            </a>
            <a
              href="#especialidades"
              onClick={(e) => { e.preventDefault(); scrollTo('#especialidades', { offset: -72 }) }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'transparent',
                color: 'var(--color-text-light)',
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: 'var(--t-base)',
                padding: '0.9rem 2rem',
                borderRadius: 'var(--pill)',
                border: '1px solid rgba(228,228,242,0.22)',
                transition: 'border-color var(--dur-fast), color var(--dur-fast)',
                minHeight: '52px',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)'
                ;(e.currentTarget as HTMLElement).style.color = 'var(--color-process)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(228,228,242,0.22)'
                ;(e.currentTarget as HTMLElement).style.color = 'var(--color-text-light)'
              }}
            >
              Ver especialidades
            </a>
          </div>
        </div>

        {/* Stats confianza */}
        <div
          ref={statsRef}
          style={{
            marginTop: 'var(--s-xl)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--s-lg)',
            paddingTop: 'var(--s-lg)',
            borderTop: '1px solid rgba(228,228,242,0.10)',
            opacity: 0,
          }}
          aria-label="Estadísticas del centro médico"
        >
          {statsConfianza.map((stat) => (
            <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-xl)',
                color: 'var(--color-text-light)',
                letterSpacing: '-0.02em',
              }}>
                {stat.valor}
              </span>
              <span style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-sm)',
                color: 'rgba(228,228,242,0.55)',
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        aria-label="Desplazar hacia abajo"
        onClick={() => scrollTo('#especialidades', { offset: -72 })}
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: 'var(--gutter)',
          background: 'none',
          border: '1px solid rgba(228,228,242,0.18)',
          borderRadius: '50%',
          width: '44px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--color-muted)',
          transition: 'border-color var(--dur-fast), color var(--dur-fast)',
          animation: 'pulseDot 2.5s ease-in-out infinite',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process)'
          ;(e.currentTarget as HTMLElement).style.color = 'var(--color-process)'
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(228,228,242,0.18)'
          ;(e.currentTarget as HTMLElement).style.color = 'var(--color-muted)'
        }}
      >
        <ChevronDown size={18} aria-hidden="true" />
      </button>
    </section>
  )
}
