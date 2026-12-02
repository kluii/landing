'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let frame = 0
    let targetX = 0.72
    let targetY = 0.32
    let x = targetX
    let y = targetY

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      targetX = (event.clientX - rect.left) / rect.width
      targetY = (event.clientY - rect.top) / rect.height
    }

    const tick = () => {
      x += (targetX - x) * 0.07
      y += (targetY - y) * 0.07
      el.style.setProperty('--glow-x', `${(x * 100).toFixed(2)}%`)
      el.style.setProperty('--glow-y', `${(y * 100).toFixed(2)}%`)
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', move, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <div ref={ref} className="hero-glow" aria-hidden="true" />
}
