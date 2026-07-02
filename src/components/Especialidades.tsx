import { useEffect, useRef } from 'react'
import {
  Stethoscope, HeartPulse, Baby, Bone,
  ShieldCheck, ScanFace, Salad, FlaskConical,
} from 'lucide-react'
import { gsap, ScrollTrigger, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { especialidades, type Especialidad } from '@/data/content'

const iconMap: Record<string, React.ElementType> = {
  stethoscope: Stethoscope,
  'heart-pulse': HeartPulse,
  baby: Baby,
  bone: Bone,
  'shield-check': ShieldCheck,
  'scan-face': ScanFace,
  salad: Salad,
  'flask-conical': FlaskConical,
}

const tagColorStyles: Record<string, { bg: string; bd: string; text: string }> = {
  process: {
    bg: 'var(--color-process-bg)',
    bd: 'var(--color-process-bd)',
    text: 'var(--color-process)',
  },
  transform: {
    bg: 'var(--color-transform-bg)',
    bd: 'var(--color-transform-bd)',
    text: 'var(--color-transform)',
  },
  result: {
    bg: 'var(--color-result-bg)',
    bd: 'var(--color-result-bd)',
    text: 'var(--color-result)',
  },
}

function EspecialidadCard({ esp }: { esp: Especialidad }) {
  const Icon = iconMap[esp.icono] ?? Stethoscope
  const colors = tagColorStyles[esp.tagColor]

  return (
    <article
      className="card-lift"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        padding: 'var(--s-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-sm)',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = colors.bd
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'
      }}
    >
      {/* Icono */}
      <div
        style={{
          width: '44px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: colors.bg,
          border: `1px solid ${colors.bd}`,
          borderRadius: '4px',
          color: colors.text,
        }}
        aria-hidden="true"
      >
        <Icon size={22} strokeWidth={1.5} />
      </div>

      {/* Nombre */}
      <h3 style={{
        fontFamily: 'var(--font)',
        fontWeight: 600,
        fontSize: 'var(--t-base)',
        color: 'var(--color-text)',
        lineHeight: 1.3,
      }}>
        {esp.nombre}
      </h3>

      {/* Descripción */}
      <p style={{
        fontFamily: 'var(--font-sec)',
        fontSize: 'var(--t-sm)',
        color: 'var(--color-muted)',
        lineHeight: 1.6,
        flexGrow: 1,
      }}>
        {esp.descripcion}
      </p>

      {/* Duración turno */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--t-xs)',
          color: colors.text,
          background: colors.bg,
          border: `1px solid ${colors.bd}`,
          padding: '0.2rem 0.5rem',
          borderRadius: 'var(--pill)',
          letterSpacing: '0.06em',
        }}>
          {esp.duracionMin} min
        </span>
      </div>
    </article>
  )
}

export function Especialidades() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return

    gsap.fromTo(
      headRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: dur.scroll, ease: ease.smooth,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      }
    )

    const cards = gridRef.current?.querySelectorAll('article')
    if (cards) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0,
          duration: dur.scroll,
          ease: ease.smooth,
          stagger: dur.stagger,
          scrollTrigger: { trigger: gridRef.current, start: 'top 82%', once: true },
        }
      )
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <section
      id="especialidades"
      ref={sectionRef}
      aria-labelledby="esp-title"
      style={{
        background: 'var(--color-bg)',
        paddingBlock: 'var(--s-2xl)',
      }}
    >
      <div className="wrap">
        {/* Header */}
        <div
          ref={headRef}
          style={{ marginBottom: 'var(--s-xl)', opacity: 0 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', marginBottom: 'var(--s-sm)' }}>
            <span className="section-number">01</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-process)',
            }}>
              Especialidades
            </span>
          </div>
          <h2
            id="esp-title"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-2xl)',
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              lineHeight: 1.1,
              maxWidth: '560px',
            }}
          >
            Atención integral en 8 especialidades
          </h2>
          <p style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-base)',
            color: 'var(--color-muted)',
            marginTop: 'var(--s-sm)',
            maxWidth: '480px',
            lineHeight: 1.6,
          }}>
            Desde medicina general hasta diagnóstico de alta complejidad, en un solo lugar.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="especialidad-grid"
          style={{ gap: '1px', background: 'var(--color-border)' }}
          role="list"
          aria-label="Lista de especialidades médicas"
        >
          {especialidades.map((esp) => (
            <div key={esp.id} role="listitem" style={{ background: 'var(--color-bg)' }}>
              <EspecialidadCard esp={esp} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
