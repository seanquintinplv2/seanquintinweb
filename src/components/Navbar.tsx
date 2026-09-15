import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'

type Page = 'home' | 'about' | 'projects' | 'contact'

interface NavbarProps {
  activePage: Page
  onNavigate: (page: Page) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  audioMuted: boolean
  audioLevel: number
  onToggleMute: () => void
}

const navLinks: Array<{ name: string; page: Page }> = [
  { name: 'Home', page: 'home' },
  { name: 'About', page: 'about' },
  { name: 'Projects', page: 'projects' },
  { name: 'Contact', page: 'contact' },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mediaQuery.matches)
    const handleChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

function Navbar({ activePage, onNavigate, theme, onToggleTheme, audioMuted, audioLevel, onToggleMute }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hideNav, setHideNav] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      const isDesktop = window.matchMedia('(min-width: 768px)').matches

      setScrolled(currentY > 20)

      if (!isDesktop || menuOpen) {
        setHideNav(false)
        lastScrollY.current = currentY
        return
      }

      if (currentY <= 20) {
        setHideNav(false)
      } else if (currentY > lastScrollY.current) {
        setHideNav(true)
      } else {
        setHideNav(false)
      }

      lastScrollY.current = currentY
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  const handleNavigate = (page: Page) => {
    setMenuOpen(false)
    onNavigate(page)
  }

  if (activePage === 'home') {
    return null
  }

  return (
    <motion.nav 
      initial={{ y: 0 }}
      animate={{ y: hideNav ? -100 : 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed left-0 right-0 top-0 z-[9999] ${scrolled ? 'bg-background/95 border-b border-border backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.12)]' : 'bg-transparent'}`}
      style={{ touchAction: 'manipulation', pointerEvents: 'auto' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            handleNavigate('home')
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-widest text-text transition-colors flex-shrink-0"
        >
          <span className="hidden sm:inline">SEAN QUINTIN</span>
          <span className="sm:hidden text-base font-bold">SQ</span>
          <motion.span 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-primary"
          />
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 justify-center px-4 lg:px-8">
          <motion.ul className="flex items-center gap-3 lg:gap-8">
            {navLinks.map((link, index) => (
              <motion.li 
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.button
                  type="button"
                  onClick={() => handleNavigate(link.page)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative text-xs sm:text-sm font-semibold transition-colors duration-300 px-3 py-2 rounded-lg ${activePage === link.page ? 'text-primary' : 'text-text-secondary hover:text-text'}`}
                >
                  {link.name}
                  
                  {/* Animated underline indicator */}
                  <motion.div 
                    layoutId="navIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-primary to-primary/70 rounded-full"
                    animate={{ 
                      opacity: activePage === link.page ? 1 : 0,
                      scaleX: activePage === link.page ? 1 : 0
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 40 }}
                  />
                  
                  {/* Hover glow effect */}
                  <motion.div 
                    className="absolute inset-0 rounded-lg bg-primary/10 -z-10"
                    animate={{ opacity: activePage === link.page ? 0.2 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          {/* Theme Toggle */}
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:inline-flex h-8 sm:h-9 w-8 sm:w-9 items-center justify-center rounded-full bg-surface/90 text-text transition hover:bg-primary/15 hover:text-primary shadow-sm shadow-black/20"
            aria-label="Toggle theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === 'light' ? 180 : 0 }}
              transition={{ duration: 0.5 }}
            >
              {theme === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.36-7.36-1.42 1.42M7.05 16.95l-1.42 1.42M19.78 16.95l-1.42-1.42M7.05 7.05 5.64 5.64M12 6a6 6 0 100 12 6 6 0 000-12Z" />
                </svg>
              )}
            </motion.div>
          </motion.button>

          {/* Audio Toggle */}
          <motion.button
            type="button"
            onClick={onToggleMute}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onToggleMute()
              }
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:inline-flex h-8 sm:h-10 min-w-[32px] sm:min-w-[44px] items-center justify-center rounded-2xl bg-surface/90 text-text transition hover:bg-primary/15 hover:text-primary shadow-sm shadow-black/20"
            aria-label={audioMuted ? 'Unmute audio' : 'Mute audio'}
            style={{ touchAction: 'manipulation' }}
          >
            <SoundBarIcon level={audioLevel} />
          </motion.button>

        </div>
      </div>

      <IslandNav
        open={menuOpen}
        activePage={activePage}
        onToggle={() => setMenuOpen((current) => !current)}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={onToggleTheme}
        audioMuted={audioMuted}
        audioLevel={audioLevel}
        onToggleMute={onToggleMute}
      />
    </motion.nav>
  )
}

export default Navbar

function IslandNav({
  open,
  activePage,
  onToggle,
  onClose,
  onNavigate,
  theme,
  onToggleTheme,
  audioMuted,
  audioLevel,
  onToggleMute,
}: {
  open: boolean
  activePage: Page
  onToggle: () => void
  onClose: () => void
  onNavigate: (page: Page) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  audioMuted: boolean
  audioLevel: number
  onToggleMute: () => void
}) {
  const reduced = usePrefersReducedMotion()
  const islandRef = useRef<HTMLDivElement | null>(null)

  const close = useCallback(() => onClose(), [onClose])

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (islandRef.current && !islandRef.current.contains(target)) {
        close()
      }
    }
    const frame = window.requestAnimationFrame(() => {
      document.addEventListener('pointerdown', handlePointerDown)
    })

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [open, close])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, close])

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={islandRef}
      className="fixed bottom-5 left-0 right-0 z-[10001] flex justify-center px-4 md:hidden"
      style={{
        pointerEvents: 'none',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <nav
        aria-label="Mobile navigation"
        aria-expanded={open}
        style={{
          pointerEvents: 'auto',
          width: open ? 220 : 150,
          height: open ? 300 : 48,
          overflow: 'hidden',
          border: '1px solid rgb(var(--color-border))',
          borderRadius: open ? 20 : 999,
          background: 'rgb(var(--color-bg-secondary) / 0.96)',
          boxShadow: '0 10px 28px rgba(0,0,0,0.5)',
          transition: reduced
            ? 'none'
            : 'width 380ms cubic-bezier(.34,1.4,.4,1), height 380ms cubic-bezier(.34,1.4,.4,1), border-radius 380ms ease',
        }}
      >
        {!open ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={false}
            aria-label={`Open navigation, current page: ${navLinks.find((link) => link.page === activePage)?.name ?? 'Home'}`}
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              border: 0,
              background: 'transparent',
              color: 'rgb(var(--color-text))',
              cursor: 'pointer',
              font: '500 14px Inter, sans-serif',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgb(var(--color-primary))' }} />
            {navLinks.find((link) => link.page === activePage)?.name ?? 'Home'}
          </button>
        ) : (
          <ul style={{ listStyle: 'none', margin: 0, padding: 6 }}>
            {navLinks.map((link, index) => {
              const isActive = link.page === activePage
              return (
                <li key={link.name}>
                  <button
                    type="button"
                    onClick={() => {
                      close()
                      onNavigate(link.page)
                    }}
                    style={{
                      width: '100%',
                      height: 44,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '0 12px',
                      border: 0,
                      borderRadius: 12,
                      background: isActive ? 'rgba(var(--color-text), 0.06)' : 'transparent',
                      color: isActive ? 'rgb(var(--color-text))' : 'rgb(var(--color-text-secondary))',
                      cursor: 'pointer',
                      textAlign: 'left',
                      font: `${isActive ? 600 : 400} 15px Inter, sans-serif`,
                      opacity: open ? 1 : 0,
                      transform: open ? 'translateY(0)' : 'translateY(6px)',
                      transition: reduced
                        ? 'none'
                        : `opacity 240ms ease ${index * 40 + 100}ms, transform 240ms ease ${index * 40 + 100}ms`,
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        flexShrink: 0,
                        borderRadius: '50%',
                        background: isActive ? 'rgb(var(--color-primary))' : 'transparent',
                        border: isActive ? 'none' : '1px solid rgb(var(--color-border-light))',
                      }}
                    />
                    {link.name}
                  </button>
                </li>
              )
            })}
            <li style={{ display: 'flex', gap: 6, padding: '8px 6px 2px' }}>
              <button type="button" onClick={onToggleTheme} aria-label="Toggle theme" style={islandActionStyle}>
                {theme === 'dark' ? '☾' : '☀'}
              </button>
              <button type="button" onClick={onToggleMute} aria-label={audioMuted ? 'Unmute audio' : 'Mute audio'} style={islandActionStyle}>
                <SoundBarIcon level={audioLevel} />
              </button>
            </li>
          </ul>
        )}
      </nav>
    </div>,
    document.body,
  )
}

const islandActionStyle: CSSProperties = {
  flex: 1,
  height: 32,
  border: '1px solid rgb(var(--color-border))',
  borderRadius: 10,
  background: 'rgb(var(--color-surface))',
  color: 'rgb(var(--color-text))',
  cursor: 'pointer',
}

const SoundBarIcon = ({ level }: { level: number }) => {
  const baseHeights = [0.26, 0.55, 0.40, 0.72]
  const audioMuted = level === 0
  const normalized = audioMuted ? 0.08 : Math.max(0.08, Math.min(1, level * 1.2 + 0.08))

  return (
    <span className="inline-flex items-end justify-center gap-1">
      {baseHeights.map((base, index) => {
        const height = Math.max(4, Math.round((base + normalized * (index + 1) * 0.18) * 20))
        return (
          <motion.span
            key={index}
            className="block w-1.5 rounded-full bg-current"
            animate={{ height: `${height}px` }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            style={{ opacity: audioMuted ? 0.4 : 1 }}
          />
        )
      })}
    </span>
  )
}
