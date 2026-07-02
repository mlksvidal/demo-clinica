import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { equipo, type Doctor } from '@/data/content'

function DoctorCard({ doc }: { doc: Doctor }) {
  return (
    <article
      className="card-lift"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-process-bd)'}
      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'}
    >
      {/* Foto slot — imagen real, fallback dark */}
      <div
        className="img-slot"
        style={{ aspectRatio: '4/3', overflow: 'hidden' }}
      >
        <img
          src={`/assets/${doc.fotoSlot}.webp`}
          alt={`Ambiente de consultorio — ${doc.especialidad}`}
          width="400"
          height="300"
          loading="lazy"
          decoding="async"
          className="card-lift-img"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Contenido */}
      <div style={{ padding: 'var(--s-md)' }}>
        {/* Especialidad tag */}
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--t-xs)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--color-process)',
          marginBottom: 'var(--s-xs)',
          display: 'block',
        }}>
          {doc.especialidad}
        </span>

        {/* Nombre */}
        <h3 style={{
          fontFamily: 'var(--font)',
          fontWeight: 700,
          fontSize: 'var(--t-lg)',
          color: 'var(--color-text)',
          letterSpacing: '-0.01em',
          lineHeight: 1.2,
          marginBottom: 'var(--s-xs)',
        }}>
          {doc.nombre}
        </h3>

        {/* Matrícula */}
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--t-xs)',
          color: 'var(--color-muted)',
          marginBottom: 'var(--s-sm)',
        }}>
          {doc.matricula}
        </p>

        {/* Descripción */}
        <p style={{
          fontFamily: 'var(--font-sec)',
          fontSize: 'var(--t-sm)',
          color: 'var(--color-muted)',
          lineHeight: 1.6,
          marginBottom: 'var(--s-md)',
        }}>
          {doc.descripcion}
        </p>

        {/* Footer de la card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 'var(--s-sm)',
          borderTop: '1px solid var(--color-border)',
        }}>
          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
            {doc.atiende.slice(0, 3).map((d) => (
              <span
                key={d}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-muted)',
                  background: 'var(--color-border)',
                  padding: '0.15rem 0.45rem',
                  borderRadius: '2px',
                }}
              >
                {d.slice(0, 3)}
              </span>
            ))}
          </div>
          <span style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-xs)',
            color: 'var(--color-process)',
            fontWeight: 500,
          }}>
            {doc.anosExperiencia} años exp.
          </span>
        </div>
      </div>
    </article>
  )
}

export function Equipo() {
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
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0,
          duration: dur.scroll,
          ease: ease.smooth,
          stagger: dur.stagger * 1.5,
          scrollTrigger: { trigger: gridRef.current, start: 'top 82%', once: true },
        }
      )
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <section
      id="equipo"
      ref={sectionRef}
      aria-labelledby="equipo-title"
      style={{
        background: 'var(--color-dark-section)',
        paddingBlock: 'var(--s-2xl)',
      }}
    >
      <div className="wrap">
        {/* Header */}
        <div
          ref={headRef}
          style={{
            marginBottom: 'var(--s-xl)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--s-sm)',
            opacity: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)' }}>
            <span className="section-number">02</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-transform)',
            }}>
              Equipo Médico
            </span>
          </div>
          <h2
            id="equipo-title"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-2xl)',
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              lineHeight: 1.1,
              maxWidth: '520px',
            }}
          >
            Profesionales con trayectoria real
          </h2>
          <p style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-base)',
            color: 'var(--color-muted)',
            maxWidth: '460px',
            lineHeight: 1.6,
          }}>
            Cada médico fue elegido por su formación y por el trato que merecés cuando llegás a una consulta.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="doctor-grid"
          style={{ gap: 'var(--s-sm)' }}
          role="list"
          aria-label="Equipo médico de Médica Austral"
        >
          {equipo.map((doc) => (
            <div key={doc.id} role="listitem">
              <DoctorCard doc={doc} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
