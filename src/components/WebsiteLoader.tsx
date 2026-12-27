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
          <div className="portfolio-loader__meta"><span>SEAN QUINTIN</span><span>DESIGN / CODE / 3D</span><span>PHL · 2026</span></div>
          <div className="portfolio-loader__stage">
            <svg className="portfolio-loader__geometry" viewBox="0 0 420 360" aria-hidden="true">
              <path pathLength="1" className="loader-hex loader-hex--outer" d="M210 18 366 108v144L210 342 54 252V108Z" />
              <path pathLength="1" className="loader-hex loader-hex--inner" d="M210 66 324 132v96l-114 66L96 228v-96Z" />
              <path pathLength="1" className="loader-cross" d="M24 180h372M210 0v360" />
              <circle className="loader-orbit" cx="210" cy="180" r="74" />
            </svg>
            <div className="portfolio-loader__monogram">SQ<span /></div>
            <div className="portfolio-loader__orbit-dot" />
            <span className="portfolio-loader__coord portfolio-loader__coord--left">01 / FORM</span>
            <span className="portfolio-loader__coord portfolio-loader__coord--right">02 / MOTION</span>
          </div>
          <div className="portfolio-loader__footer">
            <div className="portfolio-loader__caption"><span>CRAFTING DIGITAL EXPERIENCES</span><span>{String(percent).padStart(2, '0')}%</span></div>
            <div className="portfolio-loader__track" role="progressbar" aria-label="Loading portfolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{ width: `${percent}%` }} /></div>
            <div className="portfolio-loader__status"><span>{clampedProgress >= 1 ? 'READY TO EXPLORE' : label}</span><span>PLEASE WAIT</span></div>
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
