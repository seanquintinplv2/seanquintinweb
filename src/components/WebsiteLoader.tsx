import { useCallback, useEffect, useRef, useState } from 'react'

export type WebsiteLoaderProps = {
  children?: React.ReactNode
  duration?: number
  progress?: number
  label?: string
  onReady?: () => void
  className?: string
  panelClassName?: string
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mediaQuery.matches)

    const handler = (event: MediaQueryListEvent) => setReduced(event.matches)
    mediaQuery.addEventListener('change', handler)

    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  return reduced
}

function segment(value: number, from: number, to: number) {
  if (to === from) return 0
  return Math.max(0, Math.min(1, (value - from) / (to - from)))
}

const FRAME_W = 240
const FRAME_H = 148
const FRAME_PERIMETER = 2 * (FRAME_W + FRAME_H)

export function WebsiteLoader({
  children,
  duration = 2300,
  progress: controlledProgress,
  label = 'Loading',
  onReady,
  className = '',
}: WebsiteLoaderProps) {
  const reduced = usePrefersReducedMotion()
  const [autoProgress, setAutoProgress] = useState(0)
  const [zooming, setZooming] = useState(false)
  const [hidden, setHidden] = useState(false)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)

  const isControlled = typeof controlledProgress === 'number'
  const rawProgress = isControlled ? controlledProgress : autoProgress
  const clampedProgress = Math.min(Math.max(rawProgress, 0), 1)
  const percent = Math.round(clampedProgress * 100)

  const frameDraw = segment(clampedProgress, 0, 0.45)
  const dotsIn = segment(clampedProgress, 0.4, 0.5)
  const lineOne = segment(clampedProgress, 0.5, 0.68)
  const lineTwo = segment(clampedProgress, 0.63, 0.82)
  const lineThree = segment(clampedProgress, 0.76, 0.96)

  useEffect(() => {
    if (isControlled) return

    function tick(timestamp: number) {
      if (startRef.current === null) {
        startRef.current = timestamp
      }

      const elapsed = timestamp - startRef.current
      const nextProgress = Math.min(elapsed / duration, 1)
      setAutoProgress(nextProgress)

      if (nextProgress < 1) {
        rafRef.current = window.requestAnimationFrame(tick)
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [duration, isControlled])

  useEffect(() => {
    if (clampedProgress >= 1 && !zooming) {
      const timeout = window.setTimeout(() => setZooming(true), reduced ? 0 : 320)
      return () => window.clearTimeout(timeout)
    }
  }, [clampedProgress, zooming, reduced])

  useEffect(() => {
    if (zooming) {
      const timeout = window.setTimeout(() => {
        setHidden(true)
        onReady?.()
      }, reduced ? 50 : 680)

      return () => window.clearTimeout(timeout)
    }
  }, [zooming, reduced, onReady])

  return (
    <div className={className} style={{ position: 'relative' }}>
      {children}

      {!hidden && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#0A0A0B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: zooming ? 0 : 1,
            transition: reduced ? 'none' : 'opacity 500ms ease 220ms',
            pointerEvents: zooming ? 'none' : 'auto',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              transform: zooming ? 'scale(16)' : 'scale(1)',
              transition: reduced ? 'none' : 'transform 650ms cubic-bezier(.6,0,.85,.3)',
            }}
          >
            <svg width={FRAME_W} height={FRAME_H} viewBox={`0 0 ${FRAME_W} ${FRAME_H}`}>
              <rect
                x="1"
                y="1"
                width={FRAME_W - 2}
                height={FRAME_H - 2}
                rx="6"
                fill="none"
                stroke="#EDEDED"
                strokeWidth="1.5"
                strokeDasharray={FRAME_PERIMETER}
                strokeDashoffset={reduced ? 0 : FRAME_PERIMETER * (1 - frameDraw)}
              />
              <line
                x1="1"
                y1="28"
                x2={FRAME_W - 1}
                y2="28"
                stroke="#EDEDED"
                strokeWidth="1"
                opacity={reduced ? 1 : dotsIn}
              />

              {[16, 30, 44].map((cx, index) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy="14"
                  r="4"
                  fill="#EDEDED"
                  opacity={reduced ? 1 : dotsIn}
                  style={{
                    transition: reduced ? 'none' : `opacity 200ms ease ${index * 80}ms`,
                  }}
                />
              ))}

              <g transform="translate(20, 48)">
                <rect
                  y="0"
                  width={(FRAME_W - 40) * (reduced ? 1 : lineOne)}
                  height="8"
                  fill="#2A2A2C"
                />
                <rect
                  y="26"
                  width={(FRAME_W - 40) * 0.72 * (reduced ? 1 : lineTwo)}
                  height="8"
                  fill="#2A2A2C"
                />
                <rect
                  y="52"
                  width={(FRAME_W - 40) * 0.5 * (reduced ? 1 : lineThree)}
                  height="8"
                  fill="#2A2A2C"
                />
              </g>
            </svg>

            <div
              style={{
                fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
                fontWeight: 300,
                fontSize: 22,
                color: '#8A8A8D',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {percent}
              <span style={{ fontSize: 13 }}>%</span>
            </div>

            <div
              style={{
                fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
                fontSize: 11,
                color: '#6E6E71',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {clampedProgress < 1 ? label : 'Ready'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function WebsiteLoaderDemo() {
  const [runId, setRunId] = useState(0)
  const replay = useCallback(() => setRunId((n) => n + 1), [])

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0B' }}>
      <WebsiteLoader key={runId} duration={2300}>
        <SamplePage onReplay={replay} />
      </WebsiteLoader>
    </div>
  )
}

function SamplePage({ onReplay }: { onReplay: () => void }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0A0A0B',
        color: '#EDEDED',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 600, marginBottom: 10 }}>Hi, I'm Sean Quintin</div>
      <p style={{ color: '#8A8A8D', maxWidth: 380, marginBottom: 26, lineHeight: 1.6 }}>
        The real page is sitting behind the frame. You just walked through the window to get here.
      </p>
      <button
        type="button"
        onClick={onReplay}
        style={{
          background: 'transparent',
          border: 'none',
          borderBottom: '1px solid #EDEDED',
          color: '#EDEDED',
          padding: '2px 0',
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          fontSize: 13,
          letterSpacing: '0.02em',
          cursor: 'pointer',
        }}
      >
        Replay loader
      </button>
    </div>
  )
}

export default WebsiteLoaderDemo
