import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Especialidades } from '@/components/Especialidades'
import { Equipo } from '@/components/Equipo'
import { Turnos } from '@/components/Turnos'
import { Confianza } from '@/components/Confianza'
import { Contacto } from '@/components/Contacto'
import { Footer } from '@/components/Footer'

export default function App() {
  return (
    <ErrorBoundary>
      <SmoothScrollProvider>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Especialidades />
          <Equipo />
          <Turnos />
          <Confianza />
          <Contacto />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </ErrorBoundary>
  )
}
