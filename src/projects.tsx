import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ArrowUpRight, ChevronLeft } from 'lucide-react'
import { appProjects, appProjectPath, type AppProject } from './project-data'
import { External, SocialIcon, Tags } from './ui'
import './portfolio-projects.css'

const compactFeatures: Record<string, readonly [string, string]> = {
  tripgenius: ['Multi-city itineraries', 'Group expense splitting'],
  codearena: ['100 original problems', 'Online judge'],
  medicare: ['Appointment booking', 'Private care records'],
  connectai: ['Direct and group chats', 'File sharing'],
  ecosight: ['Satellite comparisons', 'Live catalog search'],
  bookswap: ['Find and save listings', 'Sell or exchange books'],
  foodbridge: ['Find nearby donations', 'Coordinate pickups and deliveries'],
}

const count = appProjects.length
const wrapIndex = (position: number) => ((position % count) + count) % count
const nearestOffset = (position: number) => wrapIndex(position + count / 2) - count / 2
const normalizeWheel = (distance: number, mode: number, height: number) => distance * (mode === 1 ? 16 : mode === 2 ? height : 1)

function ProjectPreview({ project, details = false }: { project: AppProject, details?: boolean }) {
  if (!project.preview) return null
  return <figure className={['project-preview', details ? 'project-preview--details' : ''].join(' ')}>
    <img src={project.preview.path} alt={details ? project.preview.alt : ''} decoding="async" loading={details ? 'eager' : 'lazy'} draggable={false} />
    {details && <figcaption>{project.preview.caption}</figcaption>}
  </figure>
}

export function Projects() {
  const stage = useRef<HTMLOListElement>(null)
  const panels = useRef<(HTMLLIElement | null)[]>([])
  const interaction = useRef({
    position: 0, target: 0, frame: 0, lastFrame: 0, size: 600, quiet: false, active: 0,
    drag: null as null | { id: number; x: number; lastX: number; lastMs: number; speed: number; moved: boolean },
    blockClickBefore: 0, snapTimer: 0,
  })
  const [active, setActive] = useState(0)

  function draw() {
    const m = interaction.current
    // Keep every poster level while side cards recede along a shallow arc.
    for (let i = 0; i < count; i++) {
      const panel = panels.current[i]
      if (!panel) continue
      const offset = nearestOffset(i - m.position)
      const x = offset * (m.size + Math.min(28, Math.max(14, m.size * .048)))
      const z = -m.size * .29 * Math.min(2, Math.abs(offset))
      panel.style.transform = `translate3d(${x.toFixed(2)}px,0,${z.toFixed(2)}px)`
      panel.style.visibility = Math.abs(offset) > 2.05 ? 'hidden' : 'visible'
      panel.style.zIndex = String(Math.round(100 - Math.abs(offset) * 30))
    }
    const next = wrapIndex(Math.round(m.position))
    if (next !== m.active) {
      m.active = next
      setActive(next)
    }
  }

  function animate(now: number) {
    const m = interaction.current
    const dt = m.lastFrame ? Math.min(50, now - m.lastFrame) : 16
    m.lastFrame = now
    m.position += (m.target - m.position) * (m.quiet ? 1 : 1 - Math.exp(-dt / (m.drag?.moved ? 46 : 113)))
    if (Math.abs(m.target - m.position) < .001) {
      m.position = m.target; m.frame = 0; m.lastFrame = 0
      draw()
      return
    }
    draw()
    m.frame = requestAnimationFrame(animate)
  }

  function rotate(target: number) {
    const m = interaction.current
    m.target = target
    if (m.quiet) {
      m.position = target
      draw()
    } else if (!m.frame) m.frame = requestAnimationFrame(animate)
  }

  function select(index: number) {
    const m = interaction.current
    window.clearTimeout(m.snapTimer)
    rotate(Math.round(m.target) + nearestOffset(index - Math.round(m.target)))
  }

  function step(direction: number) {
    const m = interaction.current
    window.clearTimeout(m.snapTimer)
    rotate(Math.round(m.target) + direction)
  }

  useEffect(() => {
    const track = stage.current
    if (!track) return
    const m = interaction.current
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => { m.quiet = preference.matches; if (m.quiet) rotate(Math.round(m.target)) }
    const resize = () => {
      // offsetWidth is untransformed; projecting from this keeps the faces spaced at every breakpoint.
      m.size = panels.current[0]?.offsetWidth || track.clientWidth
      track.style.perspective = `${m.size * 3.05}px`
      draw()
    }
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      const horizontal = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)
      // A normal vertical page scroll stays native unless the visitor focuses the reel.
      if (!horizontal && document.activeElement !== track && !track.contains(document.activeElement)) return
      const delta = normalizeWheel(horizontal && event.deltaX ? event.deltaX : event.deltaY, event.deltaMode, track.clientHeight)
      if (!delta) return
      event.preventDefault()
      window.clearTimeout(m.snapTimer)
      if (m.quiet) {
        if (performance.now() > m.blockClickBefore) { step(Math.sign(delta)); m.blockClickBefore = performance.now() + 230 }
        return
      }
      rotate(m.target + Math.max(-.7, Math.min(.7, delta / (m.size * .94))))
      m.snapTimer = window.setTimeout(() => rotate(Math.round(m.target)), 168)
    }
    syncPreference()
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(track)
    preference.addEventListener('change', syncPreference)
    track.addEventListener('wheel', wheel, { passive: false })
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', syncPreference)
      track.removeEventListener('wheel', wheel)
      cancelAnimationFrame(m.frame)
      window.clearTimeout(m.snapTimer)
      m.frame = 0; m.lastFrame = 0
    }
  }, [])

  function pointerDown(event: ReactPointerEvent<HTMLOListElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const m = interaction.current
    window.clearTimeout(m.snapTimer)
    m.drag = { id: event.pointerId, x: event.clientX, lastX: event.clientX, lastMs: event.timeStamp, speed: 0, moved: false }
  }
  function pointerMove(event: ReactPointerEvent<HTMLOListElement>) {
    const m = interaction.current
    const d = m.drag
    if (!d || d.id !== event.pointerId) return
    if (!d.moved && Math.abs(event.clientX - d.x) <= 7) return
    if (!d.moved) {
      d.moved = true
      m.target = m.position
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.dataset.drag = 'true'
    }
    const delta = (d.lastX - event.clientX) / (m.size * .96)
    const instantaneous = delta / Math.max(8, event.timeStamp - d.lastMs)
    d.speed = d.speed * .45 + instantaneous * .55
    d.lastX = event.clientX
    d.lastMs = event.timeStamp
    if (!m.quiet) rotate(m.target + delta)
  }
  function pointerEnd(event: ReactPointerEvent<HTMLOListElement>) {
    const m = interaction.current
    const d = m.drag
    if (!d || d.id !== event.pointerId) return
    m.drag = null
    if (!d.moved) return
    delete event.currentTarget.dataset.drag
    m.blockClickBefore = performance.now() + 110
    if (m.quiet && event.type !== 'pointercancel' && Math.abs(event.clientX - d.x) > 30) step(Math.sign(d.x - event.clientX))
    else {
      const inertialOffset = event.type !== 'pointercancel' && event.timeStamp - d.lastMs < 90 ? Math.max(-1.05, Math.min(1.05, d.speed * 161)) : 0
      rotate(Math.round(m.target + inertialOffset))
    }
  }

  return <section id="projects" className="section projects-section portfolio-projects" aria-labelledby="project-section-title">
    <div className="wrap project-reel-heading">
      <div><p className="eyebrow">Engineering projects</p><h2 id="project-section-title" className="display">Selected <em>work.</em></h2></div>
      <p>Seven projects exploring mobile application development, full-stack web development, and artificial intelligence.</p>
    </div>
    <ol aria-label="Selected projects" aria-describedby="project-reel-help" tabIndex={0} className="project-cylinder" ref={stage}
      onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd}
      onLostPointerCapture={event => { if (event.target === event.currentTarget) pointerEnd(event) }} onDragStart={event => event.preventDefault()}
      onClickCapture={event => {
        if (performance.now() < interaction.current.blockClickBefore) { event.preventDefault(); event.stopPropagation() }
      }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1)
          if (document.activeElement !== event.currentTarget) event.currentTarget.focus({ preventScroll: true })
        } else if (event.key === 'Home' || event.key === 'End') {
          event.preventDefault(); select(event.key === 'Home' ? 0 : count - 1); event.currentTarget.focus({ preventScroll: true })
        } else if (event.key === 'Enter' && document.activeElement === event.currentTarget) {
          event.preventDefault(); window.location.href = appProjectPath(appProjects[active].slug)
        }
      }}>
      {appProjects.map((project, i) => <li className={`project-panel palette-${project.slug}`} key={project.slug} ref={el => { panels.current[i] = el }}>
        <a aria-label={`${project.name}: open case study`} tabIndex={active === i ? 0 : -1}
          className="project-face" draggable={false} href={appProjectPath(project.slug)}>
          <div className="project-face-copy">
            <div><p className="micro project-category">{project.category}</p><h3>{project.name}</h3><p className="project-tagline">{project.tagline}</p></div>
            <ul className="project-features">{(compactFeatures[project.slug] ?? project.features.slice(0, 2).map(([name]) => name)).map(name => <li key={name}>{name}</li>)}</ul>
            <p className="project-stack">{project.stack.slice(0, 3).join(' / ')}</p>
          </div>
          <ProjectPreview project={project} />
          <span className="project-visit" aria-hidden="true"><ArrowUpRight size={17} /></span>
        </a>
      </li>)}
    </ol>
    <div className="wrap project-reel-footer">
      <p id="project-reel-help">Drag or swipe to rotate<span> · Use arrow keys when focused</span></p>
      <div className="project-positions" aria-label="Jump to project">
        {appProjects.map((project, index) => <button type="button" key={project.slug} aria-label={`Show ${project.name}`}
          aria-pressed={active === index} onClick={() => select(index)}><span /></button>)}
      </div>
      <output aria-live="polite" className="project-count">{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} <span className="project-sr-only">{appProjects[active].name}</span></output>
    </div>
  </section>
}

export function AppCaseStudy({ project }: { project: AppProject }) {
  return <div className="case-page">
    <section className="case-hero dark" aria-labelledby="project-title">
      <div className="wrap">
        <a className="case-back" href="/#projects"><ChevronLeft size={17} /> All projects</a>
        <p className="eyebrow">{project.category}</p>
        <h1 className="app-case-title" id="project-title">{project.name}<em>.</em></h1>
        <p className="lede">{project.tagline}</p>
        <div className="actions">
          <External className="button button-primary" href={project.repository}><SocialIcon name="GitHub" /> GitHub repository</External>
          {project.demo && <External className="button" href={project.demo}>Open live project <ArrowUpRight size={17}/></External>}
        </div>
        <div className={`project-case-media palette-${project.slug}`}><ProjectPreview project={project} details /></div>
      </div>
    </section>
    <div className="case-body wrap">
      <aside className="case-index"><nav aria-label="Case study sections">
        <p className="micro">On this page</p><a href="#overview">Overview</a><a href="#features">Features</a><a href="#technology">Technology</a>
      </nav></aside>
      <div className="case-content">
        <article id="overview"><h2>Overview</h2><p>{project.description}</p></article>
        <article id="features"><h2>Features</h2><div className="case-feature-grid">
          {project.features.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
        </div></article>
        <article id="technology"><h2>Built with</h2><Tags items={project.stack} /></article>
        <a className="button" href="/#projects"><ChevronLeft size={17} /> Back to projects</a>
      </div>
    </div>
  </div>
}
