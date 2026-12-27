import { useEffect, useRef, useState } from 'react'
import './HomeIntroPreview.css'

type Page = 'home' | 'about' | 'projects' | 'contact'

interface HomeIntroPreviewProps {
  onNavigate?: (page: Page) => void
  theme?: 'dark' | 'light'
  onToggleTheme?: () => void
}

function HexField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const pointer = { x: -1000, y: -1000 }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let start = performance.now()
    let width = 0
    let height = 0
    let pixelRatio = 1

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const onPointer = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }
    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const size = width < 600 ? 27 : 38
      const dx = size * 1.74
      const dy = size * 1.5
      const cols = Math.ceil(width / dx) + 2
      const rows = Math.ceil(height / dy) + 2
      const progress = reduceMotion.matches ? 1 : Math.min((time - start) / 1150, 1)
      const centerX = width * 0.52
      const centerY = height * 0.48

      for (let row = -1; row < rows; row += 1) {
        for (let col = -1; col < cols; col += 1) {
          const x = col * dx + (row % 2) * (dx / 2)
          const y = row * dy
          const distanceFromCenter = Math.hypot(x - centerX, y - centerY)
          const arrival = Math.max(0, Math.min(1, (progress * 500 - distanceFromCenter + 180) / 260))
          const pointerDistance = Math.hypot(x - pointer.x, y - pointer.y)
          const pointerGlow = Math.max(0, 1 - pointerDistance / 210)
          const opacity = 0.09 + arrival * 0.16 + pointerGlow * 0.42

          context.beginPath()
          for (let side = 0; side < 6; side += 1) {
            const angle = (Math.PI / 3) * side
            const pointX = x + size * Math.cos(angle)
            const pointY = y + size * Math.sin(angle)
            if (side === 0) context.moveTo(pointX, pointY)
            else context.lineTo(pointX, pointY)
          }
          context.closePath()
          context.strokeStyle = `rgba(205, 176, 111, ${opacity})`
          context.lineWidth = pointerGlow > 0.72 ? 1.35 : 0.8
          context.stroke()
        }
      }

      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 180)
      glow.addColorStop(0, 'rgba(194, 160, 91, 0.11)')
      glow.addColorStop(1, 'rgba(194, 160, 91, 0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      if (!reduceMotion.matches || progress < 1) frame = window.requestAnimationFrame(draw)
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    const onMotionChange = () => {
      window.cancelAnimationFrame(frame)
      start = performance.now()
      frame = window.requestAnimationFrame(draw)
    }
    reduceMotion.addEventListener('change', onMotionChange)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      reduceMotion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return <canvas className="concept-hex-field" aria-hidden="true" ref={canvasRef} />
}

function HubNavigator({ onNavigate }: Pick<HomeIntroPreviewProps, 'onNavigate'>) {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const isOpen = hovered || pinned

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPinned(false)
        setHovered(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const openPage = (event: React.MouseEvent<HTMLAnchorElement>, page: Page) => {
    if (onNavigate) {
      event.preventDefault()
      setPinned(false)
      setHovered(false)
      onNavigate(page)
    }
  }

  return (
    <div
      className={`concept-emblem${isOpen ? ' concept-emblem--nav-open' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false)
      }}
    >
      <span className="emblem-index">01 / INTRO</span>
      <svg className="emblem-orbit" viewBox="0 0 360 360" aria-hidden="true">
        <path className="emblem-hex emblem-hex-outer" pathLength="1" d="M180 18 320 99v162l-140 81L40 261V99Z" />
        <path className="emblem-hex emblem-hex-inner" d="M180 63 281 121v118l-101 58L79 239V121Z" />
        <path className="emblem-trace" pathLength="1" d="M40 180h54l25-25h36m165 25h-54l-25 25h-36M180 18v48m0 228v48" />
        <path className="emblem-nav-spokes" pathLength="1" d="M180 180 34 62M180 180 326 62M180 180 34 298M180 180 326 298" />
        <circle className="emblem-hub-ring emblem-hub-ring--outer" cx="180" cy="180" r="51" />
        <circle className="emblem-hub-ring emblem-hub-ring--inner" cx="180" cy="180" r="42" />
        <circle className="emblem-node emblem-node-a" cx="94" cy="180" r="3" />
        <circle className="emblem-node emblem-node-b" cx="266" cy="180" r="3" />
      </svg>
      <button className="emblem-initials" type="button" aria-label={isOpen ? 'Close SQ page navigation' : 'Open SQ page navigation'} aria-expanded={isOpen} aria-controls="emblem-navigation" onClick={() => setPinned((open) => !open)}>SQ</button>
      <span className="emblem-caption">DESIGN × TECHNOLOGY</span>
      <span className="emblem-guide" aria-hidden="true">
        <span className="emblem-guide__arrow">↑</span>
        {isOpen ? 'CHOOSE A PAGE' : <><span className="emblem-guide__desktop">HOVER OR CLICK SQ TO OPEN MENU</span><span className="emblem-guide__touch">TAP SQ TO OPEN MENU</span></>}
      </span>
      <nav className="emblem-nav" id="emblem-navigation" aria-label="Main navigation" aria-hidden={!isOpen}>
        <a className="emblem-nav__node emblem-nav__node--home" href="/" aria-current="page" tabIndex={isOpen ? 0 : -1} onClick={(event) => openPage(event, 'home')}><span className="emblem-nav__dot" /><span className="emblem-nav__copy"><b>Home</b><small>REGION 01</small></span></a>
        <a className="emblem-nav__node emblem-nav__node--about" href="/?page=about" tabIndex={isOpen ? 0 : -1} onClick={(event) => openPage(event, 'about')}><span className="emblem-nav__dot" /><span className="emblem-nav__copy"><b>About</b><small>REGION 02</small></span></a>
        <a className="emblem-nav__node emblem-nav__node--projects" href="/?page=projects" tabIndex={isOpen ? 0 : -1} onClick={(event) => openPage(event, 'projects')}><span className="emblem-nav__dot" /><span className="emblem-nav__copy"><b>Projects</b><small>REGION 03</small></span></a>
        <a className="emblem-nav__node emblem-nav__node--contact" href="/?page=contact" tabIndex={isOpen ? 0 : -1} onClick={(event) => openPage(event, 'contact')}><span className="emblem-nav__dot" /><span className="emblem-nav__copy"><b>Contact</b><small>REGION 04</small></span></a>
      </nav>
    </div>
  )
}

function HomeIntroPreview({ onNavigate, theme = 'dark', onToggleTheme = () => undefined }: HomeIntroPreviewProps) {
  return (
    <main className="concept-page" id="home">
      <HexField />
      <div className="concept-vignette" aria-hidden="true" />

      <header className="concept-header">
        <a className="concept-brand" href="#home" aria-label="Sean Quintin home" onClick={(event) => { if (onNavigate) { event.preventDefault(); onNavigate('home') } }}>
          <span className="brand-mark">SQ</span>
          <span className="brand-name">SEAN QUINTIN</span>
        </a>
        <button className="concept-theme-toggle" type="button" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={theme === 'light'}>
          <span aria-hidden="true">{theme === 'dark' ? '☾' : '☼'}</span><small>{theme === 'dark' ? 'LIGHT' : 'DARK'}</small>
        </button>
        <a className="concept-contact" href="mailto:seanquintindeguzman22@gmail.com">LET’S CONNECT <span>↗</span></a>
      </header>

      <section className="concept-hero" aria-labelledby="concept-title">
        <div className="concept-copy">
          <p className="concept-eyebrow"><span /> DESIGN / CODE / 3D</p>
          <h1 id="concept-title"><span>Sean</span><span>Quintin<span className="concept-period">.</span></span></h1>
          <div className="concept-role-line">
            <span>UI/UX DESIGN</span><b />
            <span>FRONTEND</span><b />
            <span>3D EXPLORATION</span>
          </div>
          <p className="concept-description">
            I bring interface design, frontend development, and creative technology together to make digital experiences feel clear and considered.
          </p>
        </div>

        <HubNavigator onNavigate={onNavigate} />
      </section>

      <footer className="concept-footer">
        <span className="concept-index">01 <i /> 03</span>
        <span className="concept-footer-contact"><a href="mailto:seanquintindeguzman22@gmail.com">EMAIL <span>↗</span></a><i /><a href="tel:+639244857701">63+ 09244857701</a></span>
      </footer>

    </main>
  )
}

export default HomeIntroPreview
