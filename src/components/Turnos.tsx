import { useState, useId, useEffect, useRef } from 'react'
import {
  ChevronRight, ChevronLeft, Check, Loader2,
  Calendar, Clock, User, Stethoscope,
  HeartPulse, Baby, Bone, ShieldCheck, ScanFace, Salad, FlaskConical,
} from 'lucide-react'
import { especialidades, equipo, horariosSlots, type Especialidad, type Doctor } from '@/data/content'

// ─── Types ──────────────────────────────────────────────────────────────────
type Step = 'especialidad' | 'profesional' | 'fecha' | 'horario' | 'confirmar' | 'success'

interface TurnoState {
  especialidad: Especialidad | null
  profesional: Doctor | null
  fecha: string
  horario: string
}

// ─── Icon map ────────────────────────────────────────────────────────────────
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

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getNextDays(count: number): { label: string; value: string; dayName: string }[] {
  const result = []
  const today = new Date()
  let added = 0
  let offset = 1
  while (added < count) {
    const d = new Date(today)
    d.setDate(today.getDate() + offset)
    const dow = d.getDay()
    if (dow !== 0) { // no domingo
      const value = d.toISOString().split('T')[0]
      const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
      const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
      const label = `${d.getDate()} ${months[d.getMonth()]}`
      result.push({ label, value, dayName: dayNames[dow] })
      added++
    }
    offset++
  }
  return result
}

const STEPS: Step[] = ['especialidad', 'profesional', 'fecha', 'horario', 'confirmar']

const stepLabels: Record<Step, string> = {
  especialidad: 'Especialidad',
  profesional: 'Profesional',
  fecha: 'Fecha',
  horario: 'Horario',
  confirmar: 'Confirmar',
  success: 'Confirmado',
}

// ─── Step indicator ──────────────────────────────────────────────────────────
function StepIndicator({ current, steps }: { current: Step; steps: Step[] }) {
  const currentIdx = steps.indexOf(current)
  return (
    <div
      role="list"
      aria-label="Pasos del proceso de turnos"
      style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: 'var(--s-lg)' }}
    >
      {steps.map((step, i) => {
        const done = i < currentIdx
        const active = i === currentIdx
        return (
          <div key={step} role="listitem" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <div
                aria-current={active ? 'step' : undefined}
                style={{
                  width: active ? '10px' : '8px',
                  height: active ? '10px' : '8px',
                  borderRadius: '50%',
                  background: done
                    ? 'var(--color-result)'
                    : active
                    ? 'var(--color-process)'
                    : 'var(--color-border)',
                  transition: 'background var(--dur-mid), transform var(--dur-mid)',
                  transform: active ? 'scale(1.2)' : 'scale(1)',
                }}
              />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--t-xs)',
                color: active ? 'var(--color-process)' : done ? 'var(--color-result)' : 'var(--color-muted)',
                display: 'none',
              }}
              className="md:block"
              >
                {stepLabels[step]}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                flex: 1,
                height: '1px',
                width: '24px',
                background: done ? 'var(--color-result)' : 'var(--color-border)',
                transition: 'background var(--dur-mid)',
              }} aria-hidden="true" />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Selection pill ──────────────────────────────────────────────────────────
function SelectionPill({ label, value, onClear }: { label: string; value: string; onClear: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', marginBottom: 'var(--s-md)' }}>
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--t-xs)',
        color: 'var(--color-muted)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
      }}>
        {label}:
      </span>
      <span style={{
        fontFamily: 'var(--font-sec)',
        fontSize: 'var(--t-sm)',
        color: 'var(--color-text)',
        background: 'var(--color-process-bg)',
        border: '1px solid var(--color-process-bd)',
        padding: '0.25rem 0.75rem',
        borderRadius: 'var(--pill)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.375rem',
      }}>
        {value}
        <button
          aria-label={`Cambiar ${label.toLowerCase()}`}
          onClick={onClear}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-process)',
            padding: '0',
            fontSize: '0.75rem',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </span>
    </div>
  )
}

// ─── Main component ──────────────────────────────────────────────────────────
export function Turnos() {
  const headRef = useRef<HTMLDivElement>(null)

  // IntersectionObserver reveal — estado inicial aplicado vía JS
  // (nunca invisible sin JS; clase .reveal-on-scroll se agrega en mount)
  useEffect(() => {
    const el = headRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    el.classList.add('reveal-on-scroll')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const [step, setStep] = useState<Step>('especialidad')
  const [turno, setTurno] = useState<TurnoState>({
    especialidad: null,
    profesional: null,
    fecha: '',
    horario: '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof TurnoState, string>>>({})

  const formId = useId()

  // Filter doctors by selected especialidad
  const doctoresDisponibles = turno.especialidad
    ? equipo.filter((d) => d.especialidadId === turno.especialidad!.id)
    : equipo

  const fechasDisponibles = getNextDays(10)

  // Validate before confirming
  const validate = (): boolean => {
    const newErrors: typeof errors = {}
    if (!turno.especialidad) newErrors.especialidad = 'Seleccioná una especialidad'
    if (!turno.profesional) newErrors.profesional = 'Seleccioná un profesional'
    if (!turno.fecha) newErrors.fecha = 'Seleccioná una fecha'
    if (!turno.horario) newErrors.horario = 'Seleccioná un horario'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleConfirmar = async () => {
    if (!validate()) return
    setLoading(true)
    // Simulate async save
    await new Promise((r) => setTimeout(r, 1800))
    setLoading(false)
    setStep('success')
  }

  const handleReset = () => {
    setStep('especialidad')
    setTurno({ especialidad: null, profesional: null, fecha: '', horario: '' })
    setErrors({})
  }

  return (
    <section
      id="turnos"
      aria-labelledby="turnos-title"
      style={{
        background: 'var(--color-bg)',
        paddingBlock: 'var(--s-2xl)',
      }}
    >
      <div className="wrap">
        {/* Header */}
        <div ref={headRef} style={{ marginBottom: 'var(--s-xl)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', marginBottom: 'var(--s-sm)' }}>
            <span className="section-number">03</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--t-xs)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-result)',
            }}>
              Turnos Online
            </span>
          </div>
          <h2
            id="turnos-title"
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 'var(--t-2xl)',
              letterSpacing: '-0.03em',
              color: 'var(--color-text)',
              lineHeight: 1.1,
            }}
          >
            Pedí tu turno en minutos
          </h2>
          <p style={{
            fontFamily: 'var(--font-sec)',
            fontSize: 'var(--t-base)',
            color: 'var(--color-muted)',
            marginTop: 'var(--s-sm)',
            maxWidth: '460px',
            lineHeight: 1.6,
          }}>
            Sin llamadas, sin espera. Elegí especialidad, profesional y horario.
          </p>
        </div>

        {/* Contenedor del flujo */}
        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          padding: 'var(--s-lg)',
          maxWidth: '760px',
        }}>
          {step !== 'success' && (
            <StepIndicator current={step} steps={STEPS} />
          )}

          {/* ── STEP: Especialidad ── */}
          {step === 'especialidad' && (
            <fieldset style={{ border: 'none' }}>
              <legend style={{
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: 'var(--t-lg)',
                color: 'var(--color-text)',
                marginBottom: 'var(--s-md)',
                display: 'block',
              }}>
                1. ¿Qué especialidad necesitás?
              </legend>

              {errors.especialidad && (
                <p role="alert" style={{ color: 'var(--color-transform)', fontFamily: 'var(--font-sec)', fontSize: 'var(--t-sm)', marginBottom: 'var(--s-sm)' }}>
                  {errors.especialidad}
                </p>
              )}

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
                gap: 'var(--s-xs)',
              }}>
                {especialidades.map((esp) => {
                  const Icon = iconMap[esp.icono] ?? Stethoscope
                  const selected = turno.especialidad?.id === esp.id
                  return (
                    <button
                      key={esp.id}
                      type="button"
                      onClick={() => {
                        setTurno(prev => ({ ...prev, especialidad: esp, profesional: null }))
                        setErrors(prev => ({ ...prev, especialidad: undefined }))
                        setStep('profesional')
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.875rem 1rem',
                        background: selected ? 'var(--color-process-bg)' : 'var(--color-bg)',
                        border: `1px solid ${selected ? 'var(--color-process-bd)' : 'var(--color-border)'}`,
                        borderRadius: '4px',
                        cursor: 'pointer',
                        color: selected ? 'var(--color-process)' : 'var(--color-text)',
                        fontFamily: 'var(--font-sec)',
                        fontSize: 'var(--t-sm)',
                        fontWeight: selected ? 600 : 400,
                        transition: 'all var(--dur-fast)',
                        textAlign: 'left',
                        minHeight: '52px',
                      }}
                      aria-pressed={selected}
                    >
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" style={{ flexShrink: 0, color: selected ? 'var(--color-process)' : 'var(--color-muted)' }} />
                      <span style={{ lineHeight: 1.3 }}>{esp.nombre}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )}

          {/* ── STEP: Profesional ── */}
          {step === 'profesional' && (
            <div>
              {turno.especialidad && (
                <SelectionPill
                  label="Especialidad"
                  value={turno.especialidad.nombre}
                  onClear={() => { setStep('especialidad'); setTurno(prev => ({ ...prev, especialidad: null, profesional: null })) }}
                />
              )}

              <fieldset style={{ border: 'none' }}>
                <legend style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 600,
                  fontSize: 'var(--t-lg)',
                  color: 'var(--color-text)',
                  marginBottom: 'var(--s-md)',
                  display: 'block',
                }}>
                  2. Elegí un profesional
                </legend>

                {doctoresDisponibles.length === 0 && (
                  <p style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-sec)', fontSize: 'var(--t-sm)' }}>
                    No hay profesionales disponibles para esta especialidad.
                  </p>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-xs)' }}>
                  {doctoresDisponibles.map((doc) => {
                    const selected = turno.profesional?.id === doc.id
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          setTurno(prev => ({ ...prev, profesional: doc }))
                          setErrors(prev => ({ ...prev, profesional: undefined }))
                          setStep('fecha')
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--s-md)',
                          padding: '1rem',
                          background: selected ? 'var(--color-process-bg)' : 'var(--color-bg)',
                          border: `1px solid ${selected ? 'var(--color-process-bd)' : 'var(--color-border)'}`,
                          borderRadius: '4px',
                          cursor: 'pointer',
                          transition: 'all var(--dur-fast)',
                          textAlign: 'left',
                          minHeight: '72px',
                        }}
                        aria-pressed={selected}
                      >
                        {/* Foto miniatura */}
                        <div
                          className="img-slot"
                          style={{ width: '48px', height: '48px', flexShrink: 0, borderRadius: '2px', overflow: 'hidden' }}
                        >
                          <img
                            src={`/assets/${doc.fotoSlot}.webp`}
                            alt=""
                            width="48"
                            height="48"
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        {/* Info */}
                        <div style={{ flex: 1 }}>
                          <p style={{
                            fontFamily: 'var(--font)',
                            fontWeight: 600,
                            fontSize: 'var(--t-sm)',
                            color: selected ? 'var(--color-process)' : 'var(--color-text)',
                          }}>
                            {doc.nombre}
                          </p>
                          <p style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 'var(--t-xs)',
                            color: 'var(--color-muted)',
                            marginTop: '0.15rem',
                          }}>
                            {doc.matricula} · {doc.anosExperiencia} años exp.
                          </p>
                          <p style={{
                            fontFamily: 'var(--font-sec)',
                            fontSize: 'var(--t-xs)',
                            color: 'var(--color-muted)',
                            marginTop: '0.2rem',
                          }}>
                            Atiende: {doc.atiende.join(' · ')}
                          </p>
                        </div>
                        {selected && (
                          <Check size={18} style={{ color: 'var(--color-process)', flexShrink: 0 }} aria-hidden="true" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div style={{ marginTop: 'var(--s-md)', display: 'flex', gap: 'var(--s-sm)' }}>
                <button
                  type="button"
                  onClick={() => setStep('especialidad')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.375rem',
                    background: 'none',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-muted)',
                    fontFamily: 'var(--font)',
                    fontWeight: 500,
                    fontSize: 'var(--t-sm)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--pill)',
                    cursor: 'pointer',
                    minHeight: '44px',
                    transition: 'border-color var(--dur-fast)',
                  }}
                >
                  <ChevronLeft size={16} aria-hidden="true" /> Atrás
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: Fecha ── */}
          {step === 'fecha' && (
            <div>
              {turno.especialidad && (
                <SelectionPill
                  label="Especialidad"
                  value={turno.especialidad.nombre}
                  onClear={() => { setStep('especialidad'); setTurno(prev => ({ ...prev, especialidad: null, profesional: null, fecha: '' })) }}
                />
              )}
              {turno.profesional && (
                <SelectionPill
                  label="Profesional"
                  value={turno.profesional.nombre}
                  onClear={() => { setStep('profesional'); setTurno(prev => ({ ...prev, profesional: null, fecha: '' })) }}
                />
              )}

              <fieldset style={{ border: 'none' }}>
                <legend style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 600,
                  fontSize: 'var(--t-lg)',
                  color: 'var(--color-text)',
                  marginBottom: 'var(--s-md)',
                  display: 'block',
                }}>
                  3. Elegí una fecha
                </legend>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 90px), 1fr))',
                  gap: 'var(--s-xs)',
                }}>
                  {fechasDisponibles.map((f) => {
                    const selected = turno.fecha === f.value
                    return (
                      <button
                        key={f.value}
                        type="button"
                        onClick={() => {
                          setTurno(prev => ({ ...prev, fecha: f.value, horario: '' }))
                          setErrors(prev => ({ ...prev, fecha: undefined }))
                          setStep('horario')
                        }}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          padding: '0.875rem 0.5rem',
                          background: selected ? 'var(--color-process-bg)' : 'var(--color-bg)',
                          border: `1px solid ${selected ? 'var(--color-process-bd)' : 'var(--color-border)'}`,
                          borderRadius: '4px',
                          cursor: 'pointer',
                          transition: 'all var(--dur-fast)',
                          minHeight: '72px',
                        }}
                        aria-pressed={selected}
                      >
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 'var(--t-xs)',
                          color: selected ? 'var(--color-process)' : 'var(--color-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}>
                          {f.dayName}
                        </span>
                        <span style={{
                          fontFamily: 'var(--font)',
                          fontWeight: 700,
                          fontSize: 'var(--t-lg)',
                          color: selected ? 'var(--color-process)' : 'var(--color-text)',
                          lineHeight: 1.2,
                        }}>
                          {f.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div style={{ marginTop: 'var(--s-md)' }}>
                <button
                  type="button"
                  onClick={() => setStep('profesional')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.375rem',
                    background: 'none',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-muted)',
                    fontFamily: 'var(--font)',
                    fontWeight: 500,
                    fontSize: 'var(--t-sm)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--pill)',
                    cursor: 'pointer',
                    minHeight: '44px',
                    transition: 'border-color var(--dur-fast)',
                  }}
                >
                  <ChevronLeft size={16} aria-hidden="true" /> Atrás
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: Horario ── */}
          {step === 'horario' && (
            <div>
              {turno.especialidad && (
                <SelectionPill label="Especialidad" value={turno.especialidad.nombre}
                  onClear={() => { setStep('especialidad'); setTurno(prev => ({ ...prev, especialidad: null, profesional: null, fecha: '', horario: '' })) }}
                />
              )}
              {turno.profesional && (
                <SelectionPill label="Profesional" value={turno.profesional.nombre}
                  onClear={() => { setStep('profesional'); setTurno(prev => ({ ...prev, profesional: null, fecha: '', horario: '' })) }}
                />
              )}
              {turno.fecha && (
                <SelectionPill label="Fecha" value={turno.fecha}
                  onClear={() => { setStep('fecha'); setTurno(prev => ({ ...prev, fecha: '', horario: '' })) }}
                />
              )}

              <fieldset style={{ border: 'none' }}>
                <legend style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 600,
                  fontSize: 'var(--t-lg)',
                  color: 'var(--color-text)',
                  marginBottom: 'var(--s-md)',
                  display: 'block',
                }}>
                  4. Elegí un horario
                </legend>

                <div style={{ marginBottom: 'var(--s-sm)' }}>
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--t-xs)',
                    color: 'var(--color-process)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '0.5rem',
                  }}>
                    Mañana
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {horariosSlots.manana.map((h) => {
                      const selected = turno.horario === h
                      return (
                        <button
                          key={h}
                          type="button"
                          onClick={() => {
                            setTurno(prev => ({ ...prev, horario: h }))
                            setErrors(prev => ({ ...prev, horario: undefined }))
                            setStep('confirmar')
                          }}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 'var(--t-sm)',
                            padding: '0.5rem 0.875rem',
                            background: selected ? 'var(--color-process)' : 'var(--color-bg)',
                            border: `1px solid ${selected ? 'var(--color-process)' : 'var(--color-border)'}`,
                            borderRadius: '4px',
                            cursor: 'pointer',
                            color: selected ? '#fff' : 'var(--color-text)',
                            transition: 'all var(--dur-fast)',
                            minHeight: '40px',
                            minWidth: '72px',
                          }}
                          aria-pressed={selected}
                        >
                          {h}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--t-xs)',
                    color: 'var(--color-transform)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '0.5rem',
                  }}>
                    Tarde
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {horariosSlots.tarde.map((h) => {
                      const selected = turno.horario === h
                      return (
                        <button
                          key={h}
                          type="button"
                          onClick={() => {
                            setTurno(prev => ({ ...prev, horario: h }))
                            setErrors(prev => ({ ...prev, horario: undefined }))
                            setStep('confirmar')
                          }}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 'var(--t-sm)',
                            padding: '0.5rem 0.875rem',
                            background: selected ? 'var(--color-process)' : 'var(--color-bg)',
                            border: `1px solid ${selected ? 'var(--color-process)' : 'var(--color-border)'}`,
                            borderRadius: '4px',
                            cursor: 'pointer',
                            color: selected ? '#fff' : 'var(--color-text)',
                            transition: 'all var(--dur-fast)',
                            minHeight: '40px',
                            minWidth: '72px',
                          }}
                          aria-pressed={selected}
                        >
                          {h}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </fieldset>

              <div style={{ marginTop: 'var(--s-md)' }}>
                <button
                  type="button"
                  onClick={() => setStep('fecha')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.375rem',
                    background: 'none',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-muted)',
                    fontFamily: 'var(--font)',
                    fontWeight: 500,
                    fontSize: 'var(--t-sm)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--pill)',
                    cursor: 'pointer',
                    minHeight: '44px',
                  }}
                >
                  <ChevronLeft size={16} aria-hidden="true" /> Atrás
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: Confirmar ── */}
          {step === 'confirmar' && (
            <div>
              <h3 style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 'var(--t-lg)',
                color: 'var(--color-text)',
                marginBottom: 'var(--s-lg)',
              }}>
                5. Confirmá tu turno
              </h3>

              {/* Resumen */}
              <div style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                padding: 'var(--s-md)',
                marginBottom: 'var(--s-lg)',
              }}>
                <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-sm)' }}>
                  {[
                    { icon: Stethoscope, label: 'Especialidad', value: turno.especialidad?.nombre ?? '' },
                    { icon: User, label: 'Profesional', value: turno.profesional?.nombre ?? '' },
                    { icon: Calendar, label: 'Fecha', value: turno.fecha },
                    { icon: Clock, label: 'Horario', value: turno.horario },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label}>
                      <dt style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--t-xs)',
                        color: 'var(--color-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.375rem',
                        marginBottom: '0.25rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                      }}>
                        <Icon size={13} aria-hidden="true" /> {label}
                      </dt>
                      <dd style={{
                        fontFamily: 'var(--font)',
                        fontWeight: 600,
                        fontSize: 'var(--t-sm)',
                        color: 'var(--color-text)',
                      }}>
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Datos personales */}
              <form
                id={formId}
                onSubmit={(e) => { e.preventDefault(); handleConfirmar() }}
                style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}
                aria-label="Datos para el turno"
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))', gap: 'var(--s-md)' }}>
                  {[
                    { id: `${formId}-nombre`, label: 'Nombre completo', type: 'text', placeholder: 'Juan Pérez', required: true },
                    { id: `${formId}-tel`, label: 'Teléfono', type: 'tel', placeholder: '260 4XX-XXXX', required: true },
                    { id: `${formId}-email`, label: 'Email', type: 'email', placeholder: 'juan@email.com', required: false },
                    { id: `${formId}-obra`, label: 'Obra social', type: 'text', placeholder: 'OSDE / Particular / ...', required: false },
                  ].map((field) => (
                    <div key={field.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                      <label
                        htmlFor={field.id}
                        style={{
                          fontFamily: 'var(--font-sec)',
                          fontSize: 'var(--t-sm)',
                          fontWeight: 500,
                          color: 'var(--color-muted)',
                        }}
                      >
                        {field.label}{field.required && <span aria-hidden="true" style={{ color: 'var(--color-transform)' }}> *</span>}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        required={field.required}
                        style={{
                          fontFamily: 'var(--font-sec)',
                          fontSize: '1rem', // ≥16px mobile — evita autozoom iOS
                          color: 'var(--color-text)',
                          background: 'var(--color-bg)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '4px',
                          padding: '0.75rem 0.875rem',
                          outline: 'none',
                          minHeight: '48px',
                          width: '100%',
                          transition: 'border-color var(--dur-fast)',
                        }}
                        onFocus={(e) => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-process)'}
                        onBlur={(e) => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--color-border)'}
                      />
                    </div>
                  ))}
                </div>

                <p style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-xs)',
                  color: 'var(--color-muted)',
                  lineHeight: 1.5,
                }}>
                  Los campos marcados con <span aria-hidden="true" style={{ color: 'var(--color-transform)' }}>*</span> son obligatorios. Los datos son ficticios para esta demo.
                </p>

                <div style={{ display: 'flex', gap: 'var(--s-sm)', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setStep('horario')}
                    disabled={loading}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.375rem',
                      background: 'none',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-muted)',
                      fontFamily: 'var(--font)',
                      fontWeight: 500,
                      fontSize: 'var(--t-sm)',
                      padding: '0.75rem 1.25rem',
                      borderRadius: 'var(--pill)',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      minHeight: '52px',
                      opacity: loading ? 0.5 : 1,
                    }}
                  >
                    <ChevronLeft size={16} aria-hidden="true" /> Atrás
                  </button>

                  <button
                    type="submit"
                    form={formId}
                    disabled={loading}
                    aria-busy={loading}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: loading ? 'rgba(91,111,255,0.6)' : 'var(--color-process)',
                      color: '#fff',
                      fontFamily: 'var(--font)',
                      fontWeight: 700,
                      fontSize: 'var(--t-base)',
                      padding: '0.875rem 2rem',
                      borderRadius: 'var(--pill)',
                      border: 'none',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      minHeight: '52px',
                      transition: 'background var(--dur-fast)',
                    }}
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} aria-hidden="true" />
                        Confirmando...
                      </>
                    ) : (
                      <>
                        Confirmar turno
                        <ChevronRight size={18} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ── STEP: Success ── */}
          {step === 'success' && (
            <div
              role="status"
              aria-live="polite"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--s-lg)',
                paddingBlock: 'var(--s-xl)',
                textAlign: 'center',
              }}
            >
              {/* Check circle */}
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'var(--color-result-bg)',
                border: '2px solid var(--color-result-bd)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-result)',
              }}>
                <Check size={36} strokeWidth={2.5} aria-hidden="true" />
              </div>

              <div>
                <h3 style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 700,
                  fontSize: 'var(--t-xl)',
                  color: 'var(--color-text)',
                  letterSpacing: '-0.02em',
                  marginBottom: 'var(--s-sm)',
                }}>
                  Turno confirmado
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sec)',
                  fontSize: 'var(--t-base)',
                  color: 'var(--color-muted)',
                  lineHeight: 1.6,
                  maxWidth: '420px',
                }}>
                  Recibirás la confirmación por email y WhatsApp. Si necesitás cancelar, comunicate al <strong style={{ color: 'var(--color-text)' }}>260 447-8800</strong>.
                </p>
              </div>

              {/* Resumen final */}
              <div style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                padding: 'var(--s-md)',
                width: '100%',
                maxWidth: '360px',
              }}>
                <dl style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-xs)' }}>
                  {[
                    { label: 'Especialidad', value: turno.especialidad?.nombre ?? '' },
                    { label: 'Profesional', value: turno.profesional?.nombre ?? '' },
                    { label: 'Fecha', value: turno.fecha },
                    { label: 'Horario', value: turno.horario },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--s-sm)' }}>
                      <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-xs)', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {label}
                      </dt>
                      <dd style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 'var(--t-sm)', color: 'var(--color-text)', textAlign: 'right' }}>
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={handleReset}
                style={{
                  background: 'none',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-muted)',
                  fontFamily: 'var(--font)',
                  fontWeight: 500,
                  fontSize: 'var(--t-sm)',
                  padding: '0.75rem 1.5rem',
                  borderRadius: 'var(--pill)',
                  cursor: 'pointer',
                  minHeight: '44px',
                  transition: 'border-color var(--dur-fast)',
                }}
              >
                Pedir otro turno
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}
