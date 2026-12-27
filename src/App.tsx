import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import HomeIntroPreview from './components/HomeIntroPreview'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import HexagonalBackground from './components/HexagonalBackground'
import Navbar from './components/Navbar'
import { WebsiteLoader } from './components/WebsiteLoader'
import { PageTransition } from './components/PageTransition'
import PenCursor from './components/PenCursor'
import { loadClickSound, playButtonClickSound } from './utils/sound'

type Page = 'home' | 'about' | 'projects' | 'contact'

function getPageFromLocation(): Page {
  const page = new URLSearchParams(window.location.search).get('page')
  return page === 'about' || page === 'projects' || page === 'contact' ? page : 'home'
}

function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [activePage, setActivePage] = useState<Page>(getPageFromLocation)
  const [pageReady, setPageReady] = useState(false)
  const [transitionStage, setTransitionStage] = useState<'idle' | 'closing' | 'opening'>('opening')
  const [transitionVariant, setTransitionVariant] = useState<'about' | 'projects' | 'contact' | 'home-return'>('about')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = window.localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const transitionTimer = useRef<number | undefined>()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const compactViewport = window.matchMedia('(max-width: 600px)')
    const syncPageOverflow = () => {
      const lockScroll = activePage === 'home' && !compactViewport.matches
      document.body.style.overflow = lockScroll ? 'hidden' : 'auto'
      document.documentElement.style.overflow = lockScroll ? 'hidden' : 'auto'
    }

    syncPageOverflow()
    compactViewport.addEventListener('change', syncPageOverflow)

    return () => {
      compactViewport.removeEventListener('change', syncPageOverflow)
      document.body.style.overflow = 'auto'
      document.documentElement.style.overflow = 'auto'
    }
  }, [activePage])

  useEffect(() => {
    loadClickSound().catch(() => {})

    const handleButtonClick = () => void playButtonClickSound()

    document.addEventListener('click', handleButtonClick)
    return () => document.removeEventListener('click', handleButtonClick)
  }, [])

  useEffect(() => {
    if (introComplete) {
      setTransitionStage('idle')
    }
  }, [introComplete])

  useEffect(() => {
    if (transitionStage === 'idle') return
    return () => window.clearTimeout(transitionTimer.current)
  }, [transitionStage])

  const scrollToHome = () => {
    if (typeof document === 'undefined') return
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
  }

  const navigateTo = (page: Page) => {
    if (transitionStage === 'closing') return
    const nextUrl = page === 'home' ? '/' : `/?page=${page}`
    window.history.replaceState(null, '', nextUrl)
    if (page === activePage) {
      if (page === 'home') {
        scrollToHome()
      }
      return
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

    const goingHome = page === 'home'

    if (goingHome) {
      setTransitionVariant('home-return')
      setTransitionStage('closing')
      setIntroComplete(false)
      setPageReady(false)

      window.clearTimeout(transitionTimer.current)
      transitionTimer.current = window.setTimeout(() => {
        setActivePage(page)
        setTransitionStage('opening')
        setIntroComplete(true)
        setPageReady(true)
        window.clearTimeout(transitionTimer.current)
        transitionTimer.current = window.setTimeout(() => setTransitionStage('idle'), 450)
      }, 450)
      return
    }

    setTransitionVariant(page === 'about' ? 'about' : page === 'projects' ? 'projects' : 'contact')
    setTransitionStage('idle')
    setActivePage(page)
    setIntroComplete(true)
    setPageReady(true)
  }

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <About onNavigate={navigateTo} />
      case 'projects':
        return <Projects onNavigate={navigateTo} />
      case 'contact':
        return <Contact />
      case 'home':
      default:
        return <HomeIntroPreview onNavigate={navigateTo} theme={theme} onToggleTheme={toggleTheme} />
    }
  }

  const showIntroOverlay = activePage === 'home' || transitionVariant === 'home-return'
  const isSideVariant = transitionVariant === 'projects' || transitionVariant === 'contact'
  const barOneDirection = isSideVariant ? 'intro-left' : 'intro-top'
  const barTwoDirection = isSideVariant ? 'intro-right' : 'intro-bottom'
  const barExtraClass = transitionVariant === 'contact' ? 'contact-mode' : ''
  const modeClass = transitionStage === 'closing' ? 'close-mode' : ''
  const barOneClasses = `intro-bar ${barOneDirection} ${barExtraClass} ${modeClass}`.trim()
  const barTwoClasses = `intro-bar ${barTwoDirection} ${barExtraClass} ${modeClass}`.trim()

  return (
    <WebsiteLoader
      duration={2400}
      label="Opening the website"
      onReady={() => {
        setIntroComplete(true)
        setPageReady(true)
      }}
    >
      <PenCursor />
      {activePage !== 'home' && <HexagonalBackground />}
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {showIntroOverlay && (
        <div className="intro-overlay">
          <div className={barOneClasses} />
          <div className={barTwoClasses} />
        </div>
      )}
      <div className={`app transition-all duration-700 ${introComplete ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <main className={`app-page min-h-screen ${pageReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} transition-all duration-500`}>
          <AnimatePresence mode="wait">
            <PageTransition key={activePage} page={activePage}>
              {renderPage()}
            </PageTransition>
          </AnimatePresence>
        </main>
        <AnimatePresence mode="wait">
          {activePage !== 'home' && <Footer onNavigate={navigateTo} />}
        </AnimatePresence>
      </div>
    </WebsiteLoader>
  )
}

export default App
