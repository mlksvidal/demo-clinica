import { Cross } from 'lucide-react'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'
import { clinica } from '@/data/content'

export function Footer() {
  const { scrollTo } = useSmoothScroll()
  const year = new Date().getFullYear()

  const links = [
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Equipo médico', href: '#equipo' },
    { label: 'Turnos online', href: '#turnos' },
    { label: 'Obras sociales', href: '#obras-sociales' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--color-dark)',
        borderTop: '1px solid var(--color-border)',
        paddingBlock: 'var(--s-xl)',
      }}
    >
      <div className="wrap">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 'var(--s-xl)',
        }}
        className="md:grid-cols-3"
        >
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); scrollTo(0) }}
              aria-label="Médica Austral — inicio"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Cross size={20} style={{ color: 'var(--color-process)' }} aria-hidden="true" />
              <span style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-lg)',
                letterSpacing: '-0.02em',
                color: 'var(--color-text)',
              }}>
                Médica<span style={{ color: 'var(--color-process)' }}>Austral</span>
              </span>
            </a>

            <p style={{
              fontFamily: 'var(--font-sec)',
              fontSize: 'var(--t-sm)',
              color: 'var(--color-muted)',
              lineHeight: 1.6,
              maxWidth: '280px',
            }}>
              {clinica.descripcion}
            </p>

            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              color: 'var(--color-muted)',
              letterSpacing: '0.04em',
            }}>
              {clinica.direccion}
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Pie de página — navegación">
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-muted)',
              marginBottom: 'var(--s-md)',
            }}>
              Navegación
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href, { offset: -72 }) }}
                    style={{
                      fontFamily: 'var(--font-sec)',
                      fontSize: 'var(--t-sm)',
                      color: 'var(--color-muted)',
                      transition: 'color var(--dur-fast)',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-text)'}
                    onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)'}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto rápido */}
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-muted)',
              marginBottom: 'var(--s-md)',
            }}>
              Contacto directo
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
              <a
                href={`tel:${clinica.telefono.replace(/\s+/g, '')}`}
                aria-label={`Llamar a ${clinica.telefono}`}
                style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-base)',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  transition: 'color var(--dur-fast)',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-process)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-text)'}
              >
                {clinica.telefono}
              </a>
              <a
                href={`mailto:${clinica.email}`}
                style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-sm)',
                  color: 'var(--color-muted)',
                  transition: 'color var(--dur-fast)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-text)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--color-muted)'}
              >
                {clinica.email}
              </a>
              <p style={{
                fontFamily: 'var(--font-sec)',
                fontSize: 'var(--t-sm)',
                color: 'var(--color-muted)',
                lineHeight: 1.5,
              }}>
                {clinica.horario}
              </p>
            </div>

            {/* CTA turno */}
            <a
              href="#turnos"
              onClick={(e) => { e.preventDefault(); scrollTo('#turnos', { offset: -72 }) }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: 'var(--color-process)',
                color: '#fff',
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-sm)',
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--pill)',
                marginTop: 'var(--s-lg)',
                transition: 'opacity var(--dur-fast)',
                minHeight: '48px',
              }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.opacity = '0.88'}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.opacity = '1'}
            >
              Pedir turno
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: 'var(--s-xl)',
          paddingTop: 'var(--s-md)',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 'var(--s-sm)',
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-xs)',
            color: 'rgba(228, 228, 242, 0.35)',
          }}>
            &copy; {year} Centro Médico Austral S.R.L. · Demo Inkbrand
          </p>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--t-xs)',
            color: 'rgba(228, 228, 242, 0.35)',
          }}>
            Datos ficticios · Solo fines demostrativos
          </p>
        </div>
      </div>
    </footer>
  )
}
