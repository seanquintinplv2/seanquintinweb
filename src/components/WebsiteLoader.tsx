import { useCallback, useEffect, useRef, useState } from 'react'
import './WebsiteLoader.css'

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
    if (!window.matchMedia) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const handleChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

export function WebsiteLoader({
  children,
  duration = 3000,
  progress: controlledProgress,
  label = 'Loading the next level',
  onReady,
  className = '',
}: WebsiteLoaderProps) {
  const reduced = usePrefersReducedMotion()
  const [autoProgress, setAutoProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [hidden, setHidden] = useState(false)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)
  const isControlled = typeof controlledProgress === 'number'
  const rawProgress = isControlled ? controlledProgress : autoProgress
  const clampedProgress = Math.max(0, Math.min(rawProgress, 1))
  const percent = Math.round(clampedProgress * 100)
  const targetName = 'SEAN QUINTIN'
  const scrambleChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&'
  const solvedName = targetName
    .split('')
    .map((character, index) => {
      if (character === ' ') return ' '
      const revealAt = (index + 1) / (targetName.replace(' ', '').length + 1)
      if (clampedProgress >= revealAt) return character
      const seed = percent * 3 + index * 7
      return scrambleChars[(seed + Math.floor(clampedProgress * 20)) % scrambleChars.length]
    })
    .join('')

  useEffect(() => {
    if (isControlled) return
    const tick = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp
      const next = Math.min((timestamp - startRef.current) / duration, 1)
      setAutoProgress(next)
      if (next < 1) rafRef.current = window.requestAnimationFrame(tick)
    }
    rafRef.current = window.requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    }
  }, [duration, isControlled])

  useEffect(() => {
    if (clampedProgress < 1 || exiting) return
    const timeout = window.setTimeout(() => setExiting(true), reduced ? 0 : 260)
    return () => window.clearTimeout(timeout)
  }, [clampedProgress, exiting, reduced])

  useEffect(() => {
    if (!exiting) return
    const timeout = window.setTimeout(() => {
      setHidden(true)
      onReady?.()
    }, reduced ? 40 : 620)
    return () => window.clearTimeout(timeout)
  }, [exiting, reduced, onReady])

  return (
    <div className={className} style={{ position: 'relative' }}>
      {children}
      {!hidden && (
        <div className={`portfolio-loader${exiting ? ' portfolio-loader--exit' : ''}${reduced ? ' portfolio-loader--reduced' : ''}`} role="status" aria-live="polite" aria-label="Loading portfolio">
          <div className="portfolio-loader__noise" aria-hidden="true" />
          <div className="portfolio-loader__grid" aria-hidden="true" />
          <div className="portfolio-loader__beam" aria-hidden="true" />
          <div className="portfolio-loader__meta">
            <span>SQ // PORTFOLIO</span>
            <span>IDENTITY PROTOCOL</span>
            <span>PHL · 2027</span>
          </div>
          <div className="portfolio-loader__stage">
            <div className="portfolio-loader__coordinates portfolio-loader__coordinates--top" aria-hidden="true">
              <span>14.5995° N</span>
              <span>120.9842° E</span>
            </div>
            <div className="portfolio-loader__core" aria-hidden="true">
              <div className="portfolio-loader__ring portfolio-loader__ring--one" />
              <div className="portfolio-loader__ring portfolio-loader__ring--two" />
              <div className="portfolio-loader__ring portfolio-loader__ring--three" />
              <div className="portfolio-loader__axis portfolio-loader__axis--x" />
              <div className="portfolio-loader__axis portfolio-loader__axis--y" />
              <div className="portfolio-loader__particle portfolio-loader__particle--one" />
              <div className="portfolio-loader__particle portfolio-loader__particle--two" />
              <div className="portfolio-loader__particle portfolio-loader__particle--three" />
            </div>
            <div className="portfolio-loader__identity">
              <div className="portfolio-loader__system"><span /> SYSTEM INITIALIZING <span /></div>
              <div className="portfolio-loader__name" aria-label="Sean Quintin">
                {solvedName.split('').map((character, index) => (
                  <span
                    className={character === targetName[index] ? 'portfolio-loader__letter--resolved' : 'portfolio-loader__letter--scramble'}
                    key={`${index}-${character}`}
                  >
                    {character === ' ' ? '\u00A0' : character}
                  </span>
                ))}
              </div>
              <div className="portfolio-loader__glyph-line" aria-hidden="true">
                <span>01001110</span>
                <i />
                <span>IDENTITY LOCK</span>
              </div>
            </div>
            <div className="portfolio-loader__coordinates portfolio-loader__coordinates--bottom" aria-hidden="true">
              <span>SEQ / {String(Math.min(99, percent)).padStart(2, '0')}</span>
              <span>NODE / SQ-01</span>
            </div>
          </div>
          <div className="portfolio-loader__footer">
            <div className="portfolio-loader__caption">
              <span>{clampedProgress >= 1 ? 'IDENTITY CONFIRMED' : label}</span>
              <span>{String(percent).padStart(3, '0')}%</span>
            </div>
            <div className="portfolio-loader__track" role="progressbar" aria-label="Loading portfolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
              <span style={{ width: `${percent}%` }} />
              <i style={{ left: `${percent}%` }} />
            </div>
            <div className="portfolio-loader__status"><span>CREATIVE SYSTEMS</span><span>{clampedProgress >= 1 ? 'READY' : 'PLEASE WAIT'}</span></div>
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
    <div className="website-loader-demo">
      <WebsiteLoader key={runId} duration={3000}>
        <div className="website-loader-demo__content">
          <p className="eyebrow">THE QUEST CONTINUES</p>
          <h1>Hi, I’m Sean Quintin.</h1>
          <p>The first-load animation clears away to reveal the portfolio home page.</p>
          <button type="button" onClick={replay}>Replay the loading game</button>
        </div>
      </WebsiteLoader>
    </div>
  )
}

export default WebsiteLoader
