/**
 * gsap.ts — configuración centralizada de GSAP
 * Registra plugins y exporta utilidades de easing.
 * Importar este módulo ANTES de usar ScrollTrigger en cualquier componente.
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const ease = {
  smooth:  'cubic-bezier(0.16, 1, 0.3, 1)',
  organic: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

export const dur = {
  fast:    0.2,
  mid:     0.35,
  reveal:  0.9,
  scroll:  0.7,
  stagger: 0.06,
} as const

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function gsapReveal(
  targets: gsap.TweenTarget,
  options?: {
    stagger?: number
    delay?: number
    scrollTrigger?: ScrollTrigger.Vars
  }
) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0, clipPath: 'none' })
    return
  }

  return gsap.fromTo(
    targets,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: dur.scroll,
      ease: ease.smooth,
      stagger: options?.stagger ?? dur.stagger,
      delay: options?.delay ?? 0,
      scrollTrigger: options?.scrollTrigger,
    }
  )
}

export { gsap, ScrollTrigger }
