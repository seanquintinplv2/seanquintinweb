import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  FileText,
  Gamepad2,
  GraduationCap,
  Mail,
  MapPin,
  Music2,
  Phone,
  X,
} from 'lucide-react'
import { resumeAsset } from '../data/visualAssets'
import './About.css'

const profileImageSrc = new URL('../../assets/profile.jpg', import.meta.url).href

interface AboutProps {
  onNavigate?: (page: 'home' | 'about' | 'projects' | 'contact') => void
}

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    title: 'IT & Support',
    skills: ['Computer hardware', 'Software installation', 'Basic troubleshooting', 'Computer literacy', 'Networking fundamentals'],
  },
  {
    title: 'Design & Creative',
    skills: ['UI/UX design', 'Digital design', 'Figma', 'Canva', '3D modeling'],
  },
  {
    title: 'Tools & Development',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Unity', 'Godot', 'Blender', 'Onshape'],
  },
]

const interests = ['Video games', 'Fingerstyle guitar', 'New technology', 'Digital editing']

function About({ onNavigate }: AboutProps) {
  const [activeSkillGroup, setActiveSkillGroup] = useState(0)
  const [resumeOpen, setResumeOpen] = useState(false)
  const rootRef = useRef<HTMLElement | null>(null)
  const resumeDialogRef = useRef<HTMLDialogElement | null>(null)
  const closeDialogRef = useRef<HTMLButtonElement | null>(null)
  const resumeTriggerRef = useRef<HTMLButtonElement | null>(null)
  const dialogWasOpen = useRef(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const revealItems = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -28px 0px' },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const dialog = resumeDialogRef.current

    if (resumeOpen && dialog) {
      if (!dialog.open) dialog.showModal()
      document.body.classList.add('modal-open')
      dialogWasOpen.current = true
      closeDialogRef.current?.focus()
    } else {
      document.body.classList.remove('modal-open')
      if (dialogWasOpen.current) {
        dialogWasOpen.current = false
        resumeTriggerRef.current?.focus()
      }
    }

    return () => {
      document.body.classList.remove('modal-open')
      if (dialog?.open) dialog.close()
    }
  }, [resumeOpen])

  const scrollToResume = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('resume-preview')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const closeResume = () => setResumeOpen(false)

  return (
    <section id="about" ref={rootRef} className="sq-about">
      <div className="sq-about__container">
        <div className="sq-about__grid">
          <article className="sq-card sq-card--intro" data-reveal>
            <div className="sq-about__intro-meta">
              <span className="sq-eyebrow">Frontend development / UI/UX / creative tech</span>
              <span className="sq-status"><span className="sq-status__dot" /> Open to opportunities</span>
            </div>
            <h1 className="sq-about__headline">
              Hello,<br />
              I’m Sean <em>Quintin.</em>
            </h1>
            <p className="sq-about__lede">
              An Information Technology graduate focused on frontend development and UI/UX design. I build responsive digital experiences and enjoy exploring new tools, creative technology, and better ways to solve everyday problems.
            </p>
            <div className="sq-about__actions">
              <button type="button" className="sq-button sq-button--light" onClick={() => onNavigate?.('contact')}>
                Contact me <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button type="button" className="sq-button sq-button--quiet" onClick={scrollToResume}>
                Explore résumé <ArrowDown size={15} aria-hidden="true" />
              </button>
            </div>
            <div className="sq-about__intro-foot">
              <span><MapPin size={14} aria-hidden="true" /> Baesa, Caloocan City, Philippines</span>
              <span>01 — PROFILE</span>
            </div>
          </article>

          <article className="sq-card sq-card--portrait" data-reveal>
            <div className="sq-about__portrait-frame">
              <img src={profileImageSrc} alt="Portrait of Sean Quintin" />
              <span className="sq-about__portrait-index">SQ / 01</span>
              <span className="sq-about__portrait-location"><MapPin size={13} aria-hidden="true" /> CALOOCAN CITY</span>
            </div>
            <div className="sq-about__portrait-caption">
              <span>Design-minded. Detail-driven.</span>
              <span aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="sq-card sq-card--focus" data-reveal>
            <div className="sq-card__heading">
              <span className="sq-eyebrow">01 / WHAT I DO</span>
              <Code2 size={18} aria-hidden="true" />
            </div>
            <h2>Creative ideas,<br />built for the web.</h2>
            <ul className="sq-focus-list">
              <li><span>01</span> Frontend development</li>
              <li><span>02</span> UI/UX design</li>
              <li><span>03</span> 3D & digital assets</li>
            </ul>
          </article>

          <article className="sq-card sq-card--education" data-reveal>
            <div className="sq-card__heading">
              <span className="sq-eyebrow">02 / EDUCATION</span>
              <GraduationCap size={19} aria-hidden="true" />
            </div>
            <div className="sq-card__rule" />
            <p className="sq-card__overline">Bachelor of Science</p>
            <h2>Information<br />Technology</h2>
            <p className="sq-card__muted">Pamantasan ng Lungsod ng Valenzuela</p>
            <div className="sq-card__bottomline"><span>2022 — 2026</span><span>BSIT</span></div>
          </article>

          <article className="sq-card sq-card--interests" data-reveal>
            <div className="sq-card__heading">
              <span className="sq-eyebrow">03 / OFF SCREEN</span>
              <Music2 size={18} aria-hidden="true" />
            </div>
            <h2>Curiosity keeps<br />me creating.</h2>
            <p className="sq-card__muted">A few things I come back to beyond the screen.</p>
            <div className="sq-interest-list">
              {interests.map((interest, index) => (
                <span key={interest}><span>0{index + 1}</span>{interest}</span>
              ))}
            </div>
            <Gamepad2 className="sq-card__watermark" size={90} aria-hidden="true" />
          </article>

          <article className="sq-card sq-card--skills" data-reveal>
            <div className="sq-card__heading">
              <span className="sq-eyebrow">04 / TOOLKIT</span>
              <span className="sq-card__number">SKILLS</span>
            </div>
            <h2>Tools I use to<br />make ideas real.</h2>
            <div className="sq-skill-tabs" role="group" aria-label="Skill categories">
              {skillGroups.map((group, index) => (
                <button
                  key={group.title}
                  type="button"
                  className={activeSkillGroup === index ? 'is-active' : ''}
                  aria-pressed={activeSkillGroup === index}
                  onClick={() => setActiveSkillGroup(index)}
                >
                  {group.title}
                </button>
              ))}
            </div>
            <div className="sq-skill-panel" aria-live="polite">
              <h3>{skillGroups[activeSkillGroup].title}</h3>
              <div className="sq-skill-tags">
                {skillGroups[activeSkillGroup].skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
            <p className="sq-card__footnote">A practical toolkit spanning code, design, and technical support.</p>
          </article>

          <article className="sq-card sq-card--experience" data-reveal>
            <div className="sq-card__heading">
              <span className="sq-eyebrow">05 / EXPERIENCE</span>
              <Briefcase size={18} aria-hidden="true" />
            </div>
            <h2>Hands-on learning,<br />real-world systems.</h2>
            <div className="sq-experience-list">
              <div>
                <span className="sq-experience-list__marker" />
                <h3>Wireless networking</h3>
                <p>Assisted with UISP planning and point-to-point connection tests using LiteBeam M5 and Rocket M5 devices.</p>
              </div>
              <div>
                <span className="sq-experience-list__marker" />
                <h3>Flood monitoring data</h3>
                <p>Prepared annotated imagery and water-body datasets for AI-based flood monitoring.</p>
              </div>
              <div>
                <span className="sq-experience-list__marker" />
                <h3>PTZ camera hardware</h3>
                <p>Assembled camera hardware and ran stress tests to check performance.</p>
              </div>
            </div>
            <p className="sq-experience-note">Clear communication · collaboration · willingness to learn</p>
          </article>

          <section id="resume-preview" className="sq-card sq-card--resume" data-reveal aria-labelledby="sq-resume-title">
            <div className="sq-resume__heading">
              <div>
                <span className="sq-eyebrow">06 / THE DOCUMENT</span>
                <h2 id="sq-resume-title">A closer look at my résumé.</h2>
                <p>The original two-page résumé, presented as a document and ready to view or download.</p>
              </div>
              <div className="sq-resume__actions">
                <button
                  ref={resumeTriggerRef}
                  type="button"
                  className="sq-button sq-button--light"
                  onClick={() => setResumeOpen(true)}
                >
                  <FileText size={16} aria-hidden="true" /> View full résumé
                </button>
                <a className="sq-button sq-button--quiet" href={resumeAsset.pdf} download="Sean-Quintin-De-Guzman-Resume.pdf">
                  <Download size={16} aria-hidden="true" /> Download
                </a>
              </div>
            </div>
            <div className="sq-resume__viewer">
              <div className="sq-resume__viewer-bar">
                <span><span className="sq-resume__viewer-dot" /> DOCUMENT PREVIEW</span>
                <span>PDF · 2 PAGES</span>
              </div>
              <div className="sq-resume__page">
                <iframe src={`${resumeAsset.pdf}#toolbar=0&navpanes=0&view=FitH`} title="Sean Quintin De Guzman's current résumé" />
                <span>PDF / CURRENT</span>
              </div>
            </div>
          </section>

          <section className="sq-card sq-card--closing" data-reveal aria-labelledby="sq-contact-title">
            <div className="sq-closing__copy">
              <span className="sq-eyebrow">07 / SAY HELLO</span>
              <h2 id="sq-contact-title">Let’s build something<br /><em>meaningful.</em></h2>
              <p>I’m open to learning opportunities, collaboration, and connecting with people who care about technology and creativity.</p>
              <button type="button" className="sq-button sq-button--light" onClick={() => onNavigate?.('contact')}>
                Start a conversation <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="sq-closing__links" aria-label="Contact and social links">
              <a href="mailto:seanquintindeguzman22@gmail.com"><Mail size={17} aria-hidden="true" /> Email <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href="tel:+639244857701"><Phone size={17} aria-hidden="true" /> 63+ 09244857701 <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/sean-quintin-de-guzman-28989636b/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href="https://github.com/Ayskwim22" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href="https://www.instagram.com/seaniee_quintin/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
            <span className="sq-closing__index" aria-hidden="true">SQ</span>
          </section>
        </div>

        {resumeOpen && (
          <dialog
            ref={resumeDialogRef}
            className="sq-resume-dialog"
            aria-labelledby="sq-resume-dialog-title"
            onCancel={(event) => {
              event.preventDefault()
              closeResume()
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeResume()
            }}
          >
            <div className="sq-resume-dialog__panel">
              <header className="sq-resume-dialog__header">
                <div>
                  <span className="sq-eyebrow">DOCUMENT VIEWER</span>
                  <h2 id="sq-resume-dialog-title">Sean Quintin De Guzman — Résumé</h2>
                </div>
                <div className="sq-resume-dialog__tools">
                  <a className="sq-button sq-button--light" href={resumeAsset.pdf} download="Sean-Quintin-De-Guzman-Resume.pdf">
                    <Download size={15} aria-hidden="true" /> Download PDF
                  </a>
                  <button ref={closeDialogRef} type="button" className="sq-icon-button" onClick={closeResume} aria-label="Close résumé viewer">
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
              </header>
              <div className="sq-resume-dialog__document" role="document" aria-label="Current résumé PDF">
                <iframe src={resumeAsset.pdf} title="Sean Quintin De Guzman's résumé PDF" />
              </div>
            </div>
          </dialog>
        )}
      </div>
    </section>
  )
}

export default About

