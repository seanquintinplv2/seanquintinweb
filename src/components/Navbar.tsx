import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'

type Page = 'home' | 'about' | 'projects' | 'contact'

interface NavbarProps {
  activePage: Page
  onNavigate: (page: Page) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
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

function Navbar({ activePage, onNavigate, theme, onToggleTheme }: NavbarProps) {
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
          <span className="sm:hidden text-base font-bold">SEAN</span>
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
}: {
  open: boolean
  activePage: Page
  onToggle: () => void
  onClose: () => void
  onNavigate: (page: Page) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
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
          width: open ? 276 : 132,
          height: open ? 286 : 50,
          overflow: 'hidden',
          border: '1px solid rgba(var(--color-primary), 0.28)',
          borderRadius: open ? 22 : 999,
          background: 'linear-gradient(145deg, rgb(var(--color-bg-secondary) / 0.99), rgb(var(--color-bg) / 0.98))',
          boxShadow: '0 18px 48px rgba(0,0,0,0.58), 0 0 0 1px rgba(255,255,255,0.025) inset',
          transition: reduced
            ? 'none'
            : 'width 380ms cubic-bezier(.2,.8,.2,1), height 380ms cubic-bezier(.2,.8,.2,1), border-radius 380ms ease',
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
              gap: 0,
              border: 0,
              background: 'transparent',
              color: 'rgb(var(--color-text))',
              cursor: 'pointer',
              font: '500 10px "DM Mono", ui-monospace, monospace',
              letterSpacing: '.12em',
            }}
          >
            <span className="island-nav__current" style={{ display: 'block', margin: '0 auto', lineHeight: 1 }}>{navLinks.find((link) => link.page === activePage)?.name ?? 'Home'}</span>
          </button>
        ) : (
          <div className="island-nav__open">
            <div className="island-nav__header">
              <div><span>SITE INDEX</span><small>CHOOSE A PAGE</small></div>
              <span className="island-nav__count">04 / PAGES</span>
              <button type="button" className="island-nav__close" onClick={close} aria-label="Close navigation">×</button>
            </div>
            <ul className="island-nav__links">
              {navLinks.map((link, index) => {
                const isActive = link.page === activePage
                return (
                  <li key={link.name}>
                    <button
                      type="button"
                      className={`island-nav__link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => {
                        close()
                        onNavigate(link.page)
                      }}
                      style={{ transitionDelay: reduced ? '0ms' : `${index * 35 + 60}ms` }}
                    >
                      <span className="island-nav__number">0{index + 1}</span>
                      <span className="island-nav__label">{link.name}</span>
                      <span className="island-nav__arrow" aria-hidden="true">↗</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="island-nav__actions">
              <button type="button" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={theme === 'light'}>
                <span aria-hidden="true">{theme === 'dark' ? '☾' : '☼'}</span>{theme === 'dark' ? 'SWITCH TO LIGHT' : 'SWITCH TO DARK'}
              </button>
            </div>
          </div>
        )}
      </nav>
    </div>,
    document.body,
  )
}

