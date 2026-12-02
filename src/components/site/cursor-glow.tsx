'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const interactive = !reducedMotion && !coarsePointer

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0

    let targetX = -9999
    let targetY = -9999
    let targetActive = 0
    let currX = 0
    let currY = 0
    let currActive = 0

    const spacing = 28
    const influenceRadius = 176

    const draw = () => {
      if (!width || !height) return
      ctx.clearRect(0, 0, width, height)

      const cols = Math.floor(width / spacing) + 1
      const rows = Math.floor(height / spacing) + 1
      const offsetX = (width - (cols - 1) * spacing) / 2
      const offsetY = (height - (rows - 1) * spacing) / 2

      const cx = width * 0.5
      const cy = height * 0.38
      const rx = width * 0.56
      const ry = height * 0.62

      for (let r = 0; r < rows; r++) {
        const py = offsetY + r * spacing
        const ny = (py - cy) / ry

        for (let c = 0; c < cols; c++) {
          const px = offsetX + c * spacing
          const nx = (px - cx) / rx
          const edgeDist = nx * nx + ny * ny
          if (edgeDist > 1.1) continue

          const edgeFade = Math.max(0, 1 - edgeDist)
          const baseAlpha = 0.085 * edgeFade

          let drawX = px
          let drawY = py
          let radius = 1.05
          let alpha = baseAlpha
          let accentMix = 0

          if (interactive && currActive > 0.005) {
            const dx = px - currX
            const dy = py - currY
            const distSq = dx * dx + dy * dy
            if (distSq < influenceRadius * influenceRadius) {
              const dist = Math.sqrt(distSq)
              const falloff = 1 - dist / influenceRadius
              const smooth = falloff * falloff * (3 - 2 * falloff) * currActive

              if (dist > 0.5) {
                const push = smooth * 3.2
                drawX += (dx / dist) * push
                drawY += (dy / dist) * push
              }

              radius = 1.05 + smooth * 0.85
              alpha = baseAlpha + smooth * 0.34
              accentMix = smooth
            }
          }

          if (alpha <= 0.01) continue

          if (accentMix > 0.05) {
            const red = Math.round(242 + (224 - 242) * accentMix)
            const green = Math.round(239 + (122 - 239) * accentMix)
            const blue = Math.round(233 + (63 - 233) * accentMix)
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`
          } else {
            ctx.fillStyle = `rgba(242, 239, 233, ${alpha.toFixed(3)})`
          }

          ctx.beginPath()
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const tick = () => {
      currX += (targetX - currX) * 0.14
      currY += (targetY - currY) * 0.14
      currActive += (targetActive - currActive) * 0.12

      draw()

      const settled =
        Math.abs(targetX - currX) < 0.2 &&
        Math.abs(targetY - currY) < 0.2 &&
        Math.abs(targetActive - currActive) < 0.005

      if (!settled) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const schedule = () => {
      if (!rafId && interactive) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom

      if (inside) {
        const nextX = event.clientX - rect.left
        const nextY = event.clientY - rect.top
        if (currActive < 0.01) {
          currX = nextX
          currY = nextY
        }
        targetX = nextX
        targetY = nextY
        targetActive = 1
        schedule()
      } else if (targetActive > 0) {
        targetActive = 0
        schedule()
      }
    }

    const onLeave = () => {
      targetActive = 0
      schedule()
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    if (interactive) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('mouseleave', onLeave)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      if (interactive) {
        window.removeEventListener('pointermove', onMove)
        document.removeEventListener('mouseleave', onLeave)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />
}
