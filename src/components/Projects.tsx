import { featureAssets, videoAssets } from '../data/visualAssets'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './Projects.css'

type ProjectItem = {
  category: string
  title: string
  description: string
  type: 'image' | 'video' | 'pdf'
  src: string
  tags: string[]
  size: 'large' | 'medium' | 'small'
  pdfSrc?: string
  websiteUrl?: string
}

const featuredProjects: ProjectItem[] = [
  {
    category: 'Website',
    title: 'Malanday Edutrack',
    description: 'Developed a web-based document request system with QR code integration for faster processing and verification.',
    type: 'image',
    src: featureAssets.malanday,
    tags: ['School Website', 'QR Code', 'Database'],
    size: 'large',
    websiteUrl: 'https://malanday-edutrack-tau.vercel.app/'
  },
  {
    category: 'Website',
    title: 'Kamora',
    description: 'Developed a modern restaurant frontend interface emphasizing responsive design and user-centered experience.',
    type: 'image',
    src: featureAssets.kamora,
    tags: ['Restaurant UI', 'Responsive', 'Design', 'Commission','Prototype'],
    size: 'medium',
    websiteUrl: 'https://kamora.netlify.app/'
  },
  {
    category: 'Website ',
    title: 'PaWook Ui',
    description: 'A refined creative identity built around premium visual cues and polished composition.',
    type: 'image',
    src: featureAssets.website1,
    tags: ['Prototype', 'UI', 'Website'],
    size: 'small'
  },
  {
    category: '3D',
    title: 'low Poly & High Poly Car Concept',
    description: 'A sophisticated product portrait with bold lighting and premium mood.',
    type: 'image',
    src: featureAssets.frontCar,
    tags: ['Car', 'Sculpture', '3D ','Project','Blender'],
    size: 'medium'
  },


  
  {
    category: 'Simulation',
    title: 'Simulation Detector',
    description: 'A layered simulation concept combining motion, product imagery, and premium atmosphere.',
    type: 'video',
    src: videoAssets.simulationVideo,
    tags: ['Intern Project', '3D', 'Simulation','Blender'],
    size: 'small'
  }

  
]

const archiveProjects: ProjectItem[] = [
 {
    category: 'Character Modeling',
    title: 'Lexi Illustration',
    description: 'A character-focused creative study with expressive form and color.',
    type: 'image',
    src: new URL('../../assets/Lexi.png', import.meta.url).href,
    tags: ['Character', '3D', 'Blender'],
    size: 'small'
  },

  {
    category: 'Face Modelling',
    title: 'Creating Face Expression',
    description: 'A dynamic still frame exploring character and visual storytelling.',
    type: 'image',
    src: new URL('../../assets/expression.png', import.meta.url).href,
    tags: ['Visual', 'Expression', '3D', 'Blender'],
    size: 'small'
  },
 {
    category: 'Character Expression',
    title: 'Animating Expression',
    description: 'A polished asset showing a final art direction and character mood.',
    type: 'image',
    src: new URL('../../assets/finalizing expression.png', import.meta.url).href,
    tags: ['3D', 'Blender'],
    size: 'small'
  },

 
  {
    category: 'Video',
    title: 'Final Expression',
    description: 'A motion asset from the archive showcasing pacing, atmosphere, and storytelling.',
    type: 'video',
    src: new URL('../../assets/final expression.mp4', import.meta.url).href,
    tags: ['Animation', '3D', 'Blender'],
    size: 'small'
  },
  {
    category: 'Video',
    title: 'Animating Expression',
    description: 'A motion asset from the archive showcasing pacing, atmosphere, and storytelling.',
    type: 'video',
    src: new URL('../../assets/video expression.mp4', import.meta.url).href,
    tags: ['3D', 'Animation','Blender'],
    size: 'small'
  },
 {
    category: '3D',
    title: 'Lexi',
    description: 'An anatomy-driven sketch study with dynamic motion and gesture.',
    type: 'image',
    src: new URL('../../assets/pose1.png', import.meta.url).href,
    tags: ['Fantasy', '3D', 'Blender'],
    size: 'small'
  },
  {
    category: '3D',
    title: 'Lexi New Variant',
    description: 'A companion study exploring alternate character styling and form.',
    type: 'image',
    src: new URL('../../assets/lexi2.png', import.meta.url).href,
    tags: ['Horror', '3D', 'Blender'],
    size: 'small'
  },
 
  {
    category: '3D',
    title: 'Product Donut',
    description: 'A quirky product visual with bright color and motion-ready style.',
    type: 'image',
    src: new URL('../../assets/donut.png', import.meta.url).href,
    tags: ['Product', 'Illustration', 'Visual'],
    size: 'small'
  },
  {
    category: 'Game Assets',
    title: 'Tears of Forgotten',
    description: 'A dramatic illustration exploring memory and emotion.',
    type: 'image',
    src: new URL('../../assets/tears of forgotten.png', import.meta.url).href,
    tags: ['Collectible', 'Power-ups', '2D'],
    size: 'small'
  },
  {
    category: 'Game Assets',
    title: 'Burning Coal',
    description: 'A bold study in contrast, lighting, and refined graphic tone.',
    type: 'image',
    src: new URL('../../assets/Burning coal.png', import.meta.url).href,
    tags: ['Collectible', 'Power-ups', '2D'],
    size: 'medium'
  },
  {
    category: 'Game Assets',
    title: 'Golden Feather',
    description: 'A premium visual identity asset with polished texture and mood.',
    type: 'image',
    src: new URL('../../assets/Golden Feather.png', import.meta.url).href,
    tags: ['Collectible', 'Power-ups', '2D'],
    size: 'small'
  },
  {
    category: 'Game Assets',
    title: 'Latern of Courage',
    description: 'A creative illustration exploring light, narrative, and atmosphere.',
    type: 'image',
    src: new URL('../../assets/Latern of Courage.png', import.meta.url).href,
    tags: ['Collectible', 'Power-ups', '2D'],
    size: 'small'
  },
 
  {
    category: 'Game Assets',
    title: 'Digital Anger',
    description: 'A conceptual piece with dramatic energy and visual impact.',
    type: 'image',
    src: new URL('../../assets/anger.png', import.meta.url).href,
    tags: ['Character ', '2D','Emotion', 'Concept'],
    size: 'small'
  },
  
  
  
  {
    category: 'Game Assets',
    title: 'Fear',
    description: 'A moody creative piece built around dramatic visual emotion.',
    type: 'image',
    src: new URL('../../assets/fear.png', import.meta.url).href,
    tags: ['Character ', '2D','Emotion'],
    size: 'small'
  },
 
  {
    category: 'Game Assets',
    title: 'Joy ',
    description: 'A vibrant piece with energetic color and joyful visual storytelling.',
    type: 'image',
    src: new URL('../../assets/joy.png', import.meta.url).href,
    tags: ['Emotion', '2D', 'Character'],
    size: 'small'
  },
  
  {
    category: 'Game Assets',
    title: 'Sadness',
    description: 'A portrait piece emphasizing mood and emotional detail.',
    type: 'image',
    src: new URL('../../assets/sad.png', import.meta.url).href,
    tags: ['Player','Character ', '2D','Emotion'],
    size: 'small'
  },
  
]

const allProjects: ProjectItem[] = [...featuredProjects, ...archiveProjects]

function ProjectCard({ project, index, onOpen }: { project: ProjectItem, index: number, onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className={`project-card project-card--${project.size}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      aria-label={`View ${project.title} project details`}
    >
      <div className="project-card__image">
        {project.type === 'video' ? (
          <video className="project-card__media" src={project.src} muted loop autoPlay playsInline />
        ) : (
          <img className="project-card__media" src={project.src} alt={project.title} loading={index > 2 ? 'lazy' : 'eager'} />
        )}
        <span className="project-card__shade" />
        <span className="project-card__category">{project.category.trim()}</span>
        <span className="project-card__number">{String(index + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}</span>
        <span className="project-card__open" aria-hidden="true">↗</span>
        <span className="project-card__view">VIEW PROJECT</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__title-row"><h3>{project.title}</h3><span aria-hidden="true">↗</span></div>
        <p className="project-card__description">{project.description}</p>
        <div className="project-card__tags">
          {project.tags.map((tag, idx) => (
            <span key={idx}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  )
}

function ProjectModal({ project, index, total, onClose, onNext, onPrev }: { project: ProjectItem | null, index: number, total: number, onClose: () => void, onNext: () => void, onPrev: () => void }) {
  const touchX = useRef<number | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!project) return

    const scrollY = window.scrollY || window.pageYOffset || 0
    const previousStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight
    }

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`

    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = '0'
    document.body.style.width = '100%'
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.position = previousStyles.position
      document.body.style.top = previousStyles.top
      document.body.style.left = previousStyles.left
      document.body.style.width = previousStyles.width
      document.body.style.overflow = previousStyles.overflow
      document.body.style.paddingRight = previousStyles.paddingRight
      window.scrollTo(0, scrollY)
    }
  }, [onClose, onNext, onPrev, project])

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0
  }, [project])

  if (!project) return null

  return createPortal(
    <>
      <style>{projectModalStyles}</style>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(event) => event.target === event.currentTarget && onClose()}
        className="pm-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
      >
        <motion.article
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
          className="pm-sheet"
        >
          <div className="pm-grip" />

          <div
            className="pm-shot"
            onTouchStart={(event) => {
              touchX.current = event.touches[0].clientX
            }}
            onTouchEnd={(event) => {
              if (touchX.current === null) return
              const distance = event.changedTouches[0].clientX - touchX.current
              if (Math.abs(distance) > 40) {
                if (distance < 0) onNext()
                else onPrev()
              }
              touchX.current = null
            }}
          >
            {project.type === 'video' ? (
              <video src={project.src} controls autoPlay className="h-full w-full object-cover" />
            ) : (
              <img src={project.src} alt={`${project.title} preview`} />
            )}
            <button type="button" className="pm-close" onClick={onClose} aria-label="Close project">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>

          <div className="pm-info" ref={contentRef}>
            <div className="pm-topline"><span className="pm-kind">{project.category.trim()}</span><span className="pm-counter">PROJECT {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
            <h2 id="pm-title">{project.title}</h2>
            <p className="pm-desc">{project.description}</p>
            <div className="pm-chips">
              {project.tags.map((tag, index) => (
                <span className="pm-chip" key={`${tag}-${index}`}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="pm-dock">
            <button type="button" className="pm-round" onClick={onPrev} aria-label="Previous project">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>

            {project.websiteUrl ? (
              <a className="pm-visit" href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                Visit website
                <span className="pm-knob">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
                </span>
              </a>
            ) : (
              <div className="pm-visit pm-visit-disabled">No website available</div>
            )}

            <button type="button" className="pm-round" onClick={onNext} aria-label="Next project">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </motion.article>
      </motion.div>
    </>,
    document.body
  )
}

const projectModalStyles = `
  @import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=DM+Sans:wght@400;500;600&display=swap");

  .pm-overlay {
    --sheet: rgb(var(--color-bg-secondary));
    --edge: rgb(var(--color-border));
    --text: rgb(var(--color-text));
    --muted: rgb(var(--color-text-secondary));
    --gold: rgb(var(--color-primary));
    --serif: "Fraunces", Georgia, serif;
    --sans: "DM Sans", system-ui, sans-serif;
    position: fixed;
    inset: 0;
    z-index: 10002;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: radial-gradient(ellipse at center, rgba(201, 173, 112, .09), transparent 48%), rgba(0, 0, 0, .8);
    backdrop-filter: blur(10px);
    font-family: var(--sans);
  }

  .pm-overlay * {
    box-sizing: border-box;
    margin: 0;
  }

  .pm-sheet {
    width: 100%;
    max-width: 520px;
    max-height: 94dvh;
    overflow-y: auto;
    padding: 10px 14px calc(16px + env(safe-area-inset-bottom, 0px));
    border: 1px solid var(--edge);
    border-radius: 24px;
    background: linear-gradient(145deg, rgb(var(--color-bg-tertiary)), var(--sheet) 44%);
    color: var(--text);
    box-shadow: 0 34px 100px rgba(0, 0, 0, .58), 0 0 0 1px rgba(201, 173, 112, .04) inset;
    scrollbar-width: thin;
    scrollbar-color: rgba(201, 173, 112, .4) transparent;
  }

  .pm-grip {
    width: 38px;
    height: 4px;
    margin: 0 auto 12px;
    border-radius: 4px;
    background: var(--edge);
  }

  .pm-shot {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    border: 1px solid rgba(255, 255, 255, .07);
    border-radius: 17px;
    background: linear-gradient(135deg, rgb(var(--color-bg-tertiary)), rgb(var(--color-surface)));
    touch-action: pan-y;
  }

  .pm-shot img,
  .pm-shot video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: rgb(var(--color-bg));
  }

  .pm-close {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border: 0;
    border-radius: 50%;
    background: rgba(12, 11, 9, 0.72);
    color: #f8f5ee;
    cursor: pointer;
    backdrop-filter: blur(6px);
  }

  .pm-info {
    padding: 17px 6px 4px;
  }

  .pm-topline { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
  .pm-counter { color: var(--muted); font: 8px "DM Mono", ui-monospace, monospace; letter-spacing: .12em; white-space: nowrap; }

  .pm-kind {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--gold);
    font-size: 13px;
  }

  .pm-kind::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--gold);
  }

  .pm-info h2 {
    margin: 13px 0 11px;
    font: 600 clamp(30px, 6vw, 39px)/1.02 var(--serif);
    letter-spacing: -0.035em;
  }

  .pm-desc {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.6;
  }

  .pm-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 16px;
  }

  .pm-chip {
    padding: 6px 10px;
    border: 1px solid var(--edge);
    border-radius: 999px;
    background: rgb(var(--color-surface));
    font-size: 12px;
  }

  .pm-dock {
    display: grid;
    grid-template-columns: 46px 1fr 46px;
    gap: 8px;
    margin-top: 19px;
  }

  .pm-round {
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    border: 1px solid var(--edge);
    border-radius: 50%;
    background: rgb(var(--color-surface));
    color: var(--text);
    cursor: pointer;
    transition: border-color 0.15s, color 0.15s, transform 0.15s;
  }

  .pm-round:hover {
    border-color: var(--gold);
    color: var(--gold);
  }

  .pm-round:active {
    transform: scale(0.92);
  }

  .pm-visit {
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 5px 0 20px;
    border-radius: 999px;
    background: var(--gold);
    color: #1b1407;
    font: 600 14px var(--sans);
    text-decoration: none;
    transition: filter .2s ease, transform .2s ease;
  }

  .pm-visit:hover { filter: brightness(1.08); transform: translateY(-1px); }

  .pm-visit-disabled {
    align-items: center;
    justify-content: center;
    padding: 0 20px;
    color: var(--muted);
    font-size: 12px;
    cursor: default;
  }

  .pm-knob {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #1b1407;
    color: var(--gold);
    transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .pm-visit:hover .pm-knob {
    transform: rotate(45deg);
  }

  .pm-round:focus-visible,
  .pm-visit:focus-visible,
  .pm-close:focus-visible {
    outline: 2px solid var(--text);
    outline-offset: 2px;
  }

  .pm-overlay svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  :root[data-theme='light'] .pm-kind,
  :root[data-theme='light'] .pm-round:hover {
    color: #74591d;
  }

  @media (min-width: 900px) {
    .pm-overlay {
      align-items: center;
    }

    .pm-sheet {
      display: grid;
      grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr);
      grid-template-rows: minmax(0, 1fr) auto;
      column-gap: 28px;
      width: min(1040px, 100%);
      height: min(700px, 88dvh);
      max-width: none;
      max-height: 88dvh;
      padding: 20px;
      border: 1px solid var(--edge);
      border-radius: 25px;
      overflow: hidden;
    }

    .pm-grip {
      display: none;
    }

    .pm-shot { grid-column: 1; grid-row: 1 / 3; height: 100%; min-height: 0; aspect-ratio: auto; border-radius: 18px; }
    .pm-info { grid-column: 2; grid-row: 1; align-self: center; overflow-y: auto; padding: 22px 4px 14px 0; }
    .pm-dock { grid-column: 2; grid-row: 2; margin: 10px 0 2px; }
    .pm-round { width: 42px; height: 42px; }
    .pm-dock { grid-template-columns: 42px minmax(0, 1fr) 42px; gap: 7px; }
    .pm-visit { height: 42px; padding-left: 15px; font-size: 12px; }
    .pm-knob { width: 34px; height: 34px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .pm-sheet,
    .pm-knob {
      animation: none;
      transition: none;
    }
  }
`

type ProjectsProps = {
  onNavigate?: (page: 'home' | 'about' | 'projects' | 'contact') => void
}

function Projects(_props: ProjectsProps): JSX.Element {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState('All work')
  const selectedProject = selectedProjectIndex !== null ? allProjects[selectedProjectIndex] : null
  const filters = ['All work', 'Websites', '3D', 'Game assets', 'Motion', 'Character art']
  const visibleProjects = allProjects.filter((project) => {
    if (activeFilter === 'All work') return true
    if (activeFilter === 'Websites') return project.category.toLowerCase().includes('website')
    if (activeFilter === '3D') return project.category.toLowerCase() === '3d'
    if (activeFilter === 'Game assets') return project.category.toLowerCase() === 'game assets'
    if (activeFilter === 'Motion') return project.type === 'video'
    return /character|face/i.test(project.category)
  })

  const handleOpenProject = (index: number) => {
    setSelectedProjectIndex(index)
  }

  const handleNextProject = () => {
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((selectedProjectIndex + 1) % allProjects.length)
    }
  }

  const handlePrevProject = () => {
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((selectedProjectIndex - 1 + allProjects.length) % allProjects.length)
    }
  }

  return (
    <section id="projects" className="projects-page">
      <div className="projects-shell">
        <header className="projects-heading">
          <div className="projects-heading__copy">
            <p className="projects-eyebrow"><span /> SELECTED WORK / 2026</p>
            <h2>Ideas, made<br /><em>visible.</em></h2>
            <p className="projects-intro">A collection of web interfaces, 3D studies, game assets, and motion work.</p>
          </div>
          <div className="projects-heading__index" aria-label={`${allProjects.length} projects`}>
            <span>PROJECT INDEX</span><strong>{String(allProjects.length).padStart(2, '0')}</strong><small>PIECES IN THIS COLLECTION</small>
          </div>
        </header>

        <div className="projects-toolbar">
          <div className="projects-filters" role="group" aria-label="Filter projects by category">
            {filters.map((filter) => (
              <button type="button" key={filter} className={activeFilter === filter ? 'projects-filter is-active' : 'projects-filter'} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
                {filter}<span>{filter === 'All work' ? allProjects.length : allProjects.filter((project) => filter === 'Websites' ? project.category.toLowerCase().includes('website') : filter === '3D' ? project.category.toLowerCase() === '3d' : filter === 'Game assets' ? project.category.toLowerCase() === 'game assets' : filter === 'Motion' ? project.type === 'video' : /character|face/i.test(project.category)).length}</span>
              </button>
            ))}
          </div>
          <p className="projects-result-count">SHOWING {String(visibleProjects.length).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}</p>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const index = allProjects.indexOf(project)
              return <ProjectCard key={project.title} index={index} project={project} onOpen={() => handleOpenProject(index)} />
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProjectIndex !== null && (
          <ProjectModal
            project={selectedProject}
            index={selectedProjectIndex ?? 0}
            total={allProjects.length}
            onClose={() => setSelectedProjectIndex(null)}
            onNext={handleNextProject}
            onPrev={handlePrevProject}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
