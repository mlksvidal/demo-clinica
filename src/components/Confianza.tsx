import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { obrasSociales, statsConfianza } from '@/data/content'

export function Confianza() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const obrasRef = useRef<HTMLDivElement>(null)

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

    const statItems = statsRef.current?.querySelectorAll('[data-stat]')
    if (statItems) {
      gsap.fromTo(
        statItems,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: dur.scroll,
          ease: ease.smooth,
          stagger: dur.stagger,
          scrollTrigger: { trigger: statsRef.current, start: 'top 84%', once: true },
        }
      )
    }

    const obras = obrasRef.current?.querySelectorAll('[data-obra]')
    if (obras) {
      gsap.fromTo(
        obras,
        { opacity: 0, y: 16 },
        {
          opacity: 1, y: 0,
          duration: 0.5,
          ease: ease.smooth,
          stagger: 0.05,
          scrollTrigger: { trigger: obrasRef.current, start: 'top 86%', once: true },
        }
      )
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <section
      id="obras-sociales"
      ref={sectionRef}
      aria-labelledby="confianza-title"
      style={{
        background: 'var(--color-dark-section)',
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
            <span className="section-number">04</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-transform)',
            }}>
              Obras Sociales y Confianza
            </span>
          </div>
          <h2
            id="confianza-title"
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
            15 años construyendo confianza en San Rafael
          </h2>
        </div>

        {/* Stats en dos columnas */}
        <div
          ref={statsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1px',
            background: 'var(--color-border)',
            marginBottom: 'var(--s-xl)',
          }}
          aria-label="Estadísticas del centro"
        >
          {statsConfianza.map((stat) => (
            <div
              key={stat.label}
              data-stat
              style={{
                background: 'var(--color-dark-section)',
                padding: 'var(--s-lg)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--s-xs)',
                opacity: 0,
              }}
            >
              <span style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-2xl)',
                color: 'var(--color-process)',
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}>
                {stat.valor}
              </span>
              <span style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-sm)',
                color: 'var(--color-muted)',
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Obras sociales */}
        <div style={{ marginBottom: 'var(--s-lg)' }}>
          <h3 style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-xs)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-muted)',
            marginBottom: 'var(--s-md)',
          }}>
            Obras sociales y prepagas aceptadas
          </h3>

          <div
            ref={obrasRef}
            className="obras-grid"
            style={{ gap: 'var(--s-xs)' }}
            role="list"
            aria-label="Obras sociales aceptadas"
          >
            {obrasSociales.map((obra) => (
              <div
                key={obra.id}
                data-obra
                role="listitem"
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                }}
              >
                <span style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 600,
                  fontSize: 'var(--t-sm)',
                  color: obra.id === 'particular' ? 'var(--color-result)' : 'var(--color-text)',
                  textAlign: 'center',
                }}>
                  {obra.nombre}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Nota */}
        <p style={{
          fontFamily: 'var(--font-sec)',
          fontSize: 'var(--t-sm)',
          color: 'var(--color-muted)',
          lineHeight: 1.6,
          maxWidth: '520px',
        }}>
          Consulta tu cobertura antes del turno. Aceptamos atención particular en efectivo, débito y transferencia bancaria. Cotizá al <strong style={{ color: 'var(--color-text)' }}>+54 260 447-8800</strong>.
        </p>
      </div>
    </section>
  )
}
