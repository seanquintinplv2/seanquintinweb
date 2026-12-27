import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './PenCursor.css'

type TrailPoint = { x: number; y: number; time: number }

export default function PenCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canvas || !context || !supportsFinePointer || prefersReducedMotion) return

    const points: TrailPoint[] = []
    let frame = 0
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
    const lifetime = 460
    const maxTrailLength = 190

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = document.documentElement.clientWidth
      const height = document.documentElement.clientHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const animate = (now: number) => {
      context.clearRect(0, 0, document.documentElement.clientWidth, document.documentElement.clientHeight)
      while (points.length && now - points[0].time > lifetime) points.shift()

      if (points.length > 1) {
        context.lineCap = 'round'
        context.lineJoin = 'round'
        context.shadowColor = 'rgba(201, 173, 112, .5)'
        context.shadowBlur = 4
        for (let index = 1; index < points.length; index += 1) {
          const start = points[index - 1]
          const end = points[index]
          const age = (now - end.time) / lifetime
          context.globalAlpha = Math.max(0, 1 - age) * .76
          context.strokeStyle = '#cfb879'
          context.lineWidth = 1.25 - age * .35
          context.beginPath()
          context.moveTo(start.x, start.y)
          context.lineTo(end.x, end.y)
          context.stroke()
        }
        context.globalAlpha = 1
        context.shadowBlur = 0
      }

      if (points.length) frame = window.requestAnimationFrame(animate)
      else frame = 0
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const now = performance.now()
      const previous = points[points.length - 1]
      if (!previous || Math.hypot(event.clientX - previous.x, event.clientY - previous.y) > 2) {
        points.push({ x: event.clientX, y: event.clientY, time: now })
        if (points.length > 24) points.shift()
        while (points.length > 2) {
          const length = points.slice(1).reduce((sum, point, index) => {
            const prior = points[index]
            return sum + Math.hypot(point.x - prior.x, point.y - prior.y)
          }, 0)
          if (length <= maxTrailLength) break
          points.shift()
        }
      }
      if (!frame) frame = window.requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  if (typeof document === 'undefined') return null
  return createPortal(<canvas className="pen-cursor__trail" ref={canvasRef} aria-hidden="true" />, document.body)
}
