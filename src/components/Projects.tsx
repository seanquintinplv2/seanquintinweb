import { featureAssets, videoAssets } from '../data/visualAssets'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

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

function ProjectCard({ project, onOpen }: { project: ProjectItem, onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group overflow-hidden rounded-[1.75rem] border border-border bg-background-tertiary text-left transition-all duration-200 hover:-translate-y-1 hover:border-primary"
    >
      <div className="h-52 overflow-hidden bg-black/5">
        {project.type === 'video' ? (
          <video className="h-full w-full object-cover" src={project.src} muted loop playsInline />
        ) : (
          <img className="h-full w-full object-cover" src={project.src} alt={project.title} />
        )}
      </div>
      <div className="p-5 space-y-3">
        <p className="text-xs uppercase tracking-[0.28em] text-primary/80">{project.category}</p>
        <h3 className="text-xl font-semibold text-text">{project.title}</h3>
        <p className="text-sm text-text-secondary leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="rounded-full bg-background-secondary px-3 py-1 text-xs text-text-secondary">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  )
}

function ProjectModal({ project, onClose, onNext, onPrev }: { project: ProjectItem | null, onClose: () => void, onNext: () => void, onPrev: () => void }) {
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
            <span className="pm-kind">{project.category}</span>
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
    --sheet: #151310;
    --edge: #2b2720;
    --text: #f4efe6;
    --muted: #a9a294;
    --gold: #d2ab62;
    --serif: "Fraunces", Georgia, serif;
    --sans: "DM Sans", system-ui, sans-serif;
    position: fixed;
    inset: 0;
    z-index: 10002;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.72);
    font-family: var(--sans);
  }

  .pm-overlay * {
    box-sizing: border-box;
    margin: 0;
  }

  .pm-sheet {
    width: 100%;
    max-width: 440px;
    max-height: 94vh;
    overflow-y: auto;
    padding: 10px 14px calc(14px + env(safe-area-inset-bottom, 0px));
    border: 1px solid var(--edge);
    border-bottom: 0;
    border-radius: 28px 28px 0 0;
    background: var(--sheet);
    color: var(--text);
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
    border-radius: 18px;
    background: linear-gradient(135deg, #2a2118, #0f0d0a);
    touch-action: pan-y;
  }

  .pm-shot img,
  .pm-shot video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .pm-close {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 30px;
    height: 30px;
    display: grid;
    place-items: center;
    border: 0;
    border-radius: 50%;
    background: rgba(12, 11, 9, 0.72);
    color: var(--text);
    cursor: pointer;
    backdrop-filter: blur(6px);
  }

  .pm-info {
    padding: 16px 6px 4px;
  }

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
    margin: 8px 0 10px;
    font: 600 30px/1.1 var(--serif);
    letter-spacing: -0.01em;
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
    border-radius: 8px;
    background: #1d1a15;
    font-size: 12px;
  }

  .pm-dock {
    display: grid;
    grid-template-columns: 46px 1fr 46px;
    gap: 8px;
    margin-top: 18px;
  }

  .pm-round {
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    border: 1px solid var(--edge);
    border-radius: 50%;
    background: #1d1a15;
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
  }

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

  @media (min-width: 640px) {
    .pm-overlay {
      align-items: center;
    }

    .pm-sheet {
      max-width: 480px;
      padding: 16px;
      border: 1px solid var(--edge);
      border-radius: 28px;
    }

    .pm-grip {
      display: none;
    }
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
  const selectedProject = selectedProjectIndex !== null ? allProjects[selectedProjectIndex] : null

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
    <section id="projects" className="py-24 bg-background-secondary">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-primary/80 mb-4">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-text">Projects</h2>
          <p className="mx-auto max-w-2xl text-base text-text-secondary">
            Simple project cards with a clean modal layout. Edit the content and styles directly here.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {allProjects.map((project, index) => (
            <ProjectCard key={index} project={project} onOpen={() => handleOpenProject(index)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProjectIndex !== null && (
          <ProjectModal
            project={selectedProject}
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
