import { useEffect, useRef } from 'react'
import { Phone, Mail, MapPin, Clock, AtSign } from 'lucide-react'
import { gsap, ScrollTrigger, ease, dur } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'
import { clinica } from '@/data/content'

export function Contacto() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const colsRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const mapLoaded = useRef(false)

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

    gsap.fromTo(
      colsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: dur.scroll, ease: ease.smooth,
        scrollTrigger: { trigger: colsRef.current, start: 'top 82%', once: true },
      }
    )

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  // OSM lazy load via IntersectionObserver
  useEffect(() => {
    if (!mapRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !mapLoaded.current) {
          mapLoaded.current = true
          const iframe = document.createElement('iframe')
          iframe.title = 'Mapa de ubicación de Médica Austral en San Rafael, Mendoza'
          iframe.src =
            'https://www.openstreetmap.org/export/embed.html?bbox=-68.3498%2C-34.6275%2C-68.3098%2C-34.6075&layer=mapnik&marker=-34.6175%2C-68.3298'
          iframe.width = '100%'
          iframe.height = '100%'
          iframe.style.border = 'none'
          iframe.style.display = 'block'
          iframe.loading = 'lazy'
          iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade')
          if (mapRef.current) {
            mapRef.current.innerHTML = ''
            mapRef.current.appendChild(iframe)
          }
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(mapRef.current)
    return () => observer.disconnect()
  }, [])

  const contactItems = [
    {
      icon: Phone,
      label: 'Teléfono / WhatsApp',
      value: clinica.telefono,
      href: `tel:${clinica.telefono.replace(/\s+/g, '')}`,
      ariaLabel: `Llamar a ${clinica.telefono}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: clinica.email,
      href: `mailto:${clinica.email}`,
      ariaLabel: `Enviar email a ${clinica.email}`,
    },
    {
      icon: MapPin,
      label: 'Dirección',
      value: clinica.direccion,
      href: 'https://www.openstreetmap.org/?mlat=-34.6175&mlon=-68.3298#map=16/-34.6175/-68.3298',
      ariaLabel: 'Ver ubicación en el mapa',
      external: true,
    },
    {
      icon: Clock,
      label: 'Horarios',
      value: clinica.horario,
      href: undefined,
      ariaLabel: undefined,
    },
    {
      icon: AtSign,
      label: 'Instagram',
      value: clinica.instagram,
      href: 'https://instagram.com/medicaaustral',
      ariaLabel: 'Visitar Instagram de Médica Austral',
      external: true,
    },
  ]

  return (
    <section
      id="contacto"
      ref={sectionRef}
      aria-labelledby="contacto-title"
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
            <span className="section-number">05</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-process)',
            }}>
              Contacto y Ubicación
            </span>
          </div>
          <h2
            id="contacto-title"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-2xl)',
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              lineHeight: 1.1,
            }}
          >
            Estamos en San Rafael
          </h2>
        </div>

        {/* Grid 2 cols — info | mapa */}
        <div
          ref={colsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--s-lg)',
            opacity: 0,
          }}
          className="md:grid-cols-2"
        >
          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}>
            {contactItems.map(({ icon: Icon, label, value, href, ariaLabel, external }) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--s-md)',
                  padding: 'var(--s-md)',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--color-process-bg)',
                  border: '1px solid var(--color-process-bd)',
                  borderRadius: '4px',
                  color: 'var(--color-process)',
                  flexShrink: 0,
                }}
                aria-hidden="true"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--t-xs)',
                    color: 'var(--color-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.25rem',
                  }}>
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      aria-label={ariaLabel}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      style={{
                        fontFamily: 'var(--font-sec)',
                        fontSize: 'var(--t-base)',
                        fontWeight: 500,
                        color: 'var(--color-text)',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                        transition: 'color var(--dur-fast)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-process)'}
                      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-text)'}
                    >
                      {value}
                    </a>
                  ) : (
                    <p style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-base)',
                      fontWeight: 500,
                      color: 'var(--color-text)',
                    }}>
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Mapa OSM lazy */}
          <div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              overflow: 'hidden',
              minHeight: '400px',
              position: 'relative',
            }}
          >
            {/* Placeholder antes de cargar */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 'var(--s-sm)',
                background: 'var(--color-surface)',
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            >
              <MapPin size={32} style={{ color: 'var(--color-process)', opacity: 0.6 }} />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: 'var(--color-muted)',
                letterSpacing: '0.06em',
              }}>
                Cargando mapa...
              </span>
            </div>
            <div
              ref={mapRef}
              style={{ position: 'relative', width: '100%', height: '100%', minHeight: '400px', zIndex: 1 }}
              aria-label="Mapa interactivo de OpenStreetMap mostrando la ubicación de Médica Austral"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
