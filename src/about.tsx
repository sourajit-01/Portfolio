import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, type MotionStyle } from 'framer-motion'
import './portfolio-about.css'

const journey = [
  {
    date: 'Class 7',
    category: 'Starting point',
    title: 'My first lines of HTML',
    description: 'I wrote a few lines of HTML, opened the file in a browser, and saw a page I had made. That small moment was the start of my interest in writing code.',
    note: 'HTML · The browser',
  },
  {
    date: 'Class 12',
    category: 'School',
    title: 'Computer science with Python',
    description: 'Python was where I learned to think through a problem before typing. Loops, functions, and small programs gave me a way to turn an idea into something I could run and check.',
    note: 'Python · Problem solving',
  },
  {
    date: '2025–2029',
    category: 'University',
    title: 'B.Tech in Computer Science',
    description: 'At KIIT in Bhubaneswar, I learned C++, HTML, and CSS. Building console apps gave me a reason to look beyond the screen and trace how a program stores and retrieves data.',
    note: 'KIIT University · CSE (Core) · CGPA 9.34/10',
  },
  {
    date: 'Now',
    category: 'Current focus',
    title: 'Mobile application developer',
    description: 'From turning ideas into pixels to turning pixels into powerful applications, I’m exploring how Flutter, Dart, and thoughtful design can solve real-world problems.',
  },
]

const process = [
  ['Define the problem', 'I write down what the app needs to do and who will use it. The first decision is what a useful result looks like.'],
  ['Build a small version', 'I start with one complete flow, such as adding an expense or filing a scan, then build the rest around what I learn from it.'],
  ['Test the edges', 'I try empty states, awkward inputs, and interrupted flows while there’s still time to change the design.'],
]

function Journey() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ['start 58%', 'end 58%'],
  })
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const target = list.current
    if (!target || !('IntersectionObserver' in window)) return
    const children = Array.from(target.children)
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute('data-in-view', entry.isIntersecting)
    }, { threshold: 0.09 })
    for (const child of children) io.observe(child)
    target.dataset.reveal = 'true'
    return () => {
      io.disconnect()
      delete target.dataset.reveal
      for (const child of children) child.removeAttribute('data-in-view')
    }
  }, [])

  return <section id="education" className="editorial-journey" aria-labelledby="education-title">
    <h3 className="editorial-title" id="education-title">The <em>path</em> so far.</h3>
    <motion.ol className="editorial-journey-list" ref={list} style={{ '--journey-progress': progress } as MotionStyle}>
      {journey.map(item => <li key={item.date}>
        <span className="editorial-journey-date">{item.date}</span>
        <div className="editorial-journey-card">
          <p className="editorial-journey-category">{item.category}</p>
          <h4>{item.title}</h4>
          <p className="editorial-journey-description">{item.description}</p>
          {item.note && <p className="editorial-journey-note">{item.note}</p>}
        </div>
      </li>)}
    </motion.ol>
  </section>
}

function WorkProcess() {
  const [open, setOpen] = useState<number | null>(0)
  return <section className="editorial-process" aria-labelledby="about-process-title">
    <h3 className="editorial-title" id="about-process-title">How I <em>work.</em></h3>
    <div className="editorial-process-list">
      {process.map(([title, description], index) => {
        const expanded = open === index
        return <div className="editorial-process-item" key={title}>
          <h4><button id={'process-trigger-' + index} aria-expanded={expanded} aria-controls={'process-panel-' + index} type="button" onClick={() => setOpen(expanded ? null : index)}>
            {title}<span className="editorial-process-icon" aria-hidden="true" />
          </button></h4>
          <div id={'process-panel-' + index} className="editorial-process-panel" data-expanded={expanded} aria-hidden={!expanded}>
            <div><p>{description}</p></div>
          </div>
        </div>
      })}
    </div>
  </section>
}

export function About() {
  return <section id="about" className="section dark editorial-about" aria-labelledby="about-title">
    <div className="wrap">
      <div className="editorial-about-grid">
        <div className="editorial-about-copy">
          <p className="editorial-about-label">About me</p>
          <h2 className="editorial-title" id="about-title">Beyond the <em>code.</em></h2>
          <p className="editorial-about-tagline"><strong>I build what I imagine and learn what I don’t know.</strong></p>
          <p className="editorial-about-body">I’m Sourajit Mukherjee, a Computer Science student passionate about building technology that makes a difference. With C++ as my foundation in programming and problem-solving, my interests span full-stack web development and mobile applications. For me, coding isn’t just about making things work — it’s about making things matter.</p>
          <p className="editorial-about-body">Away from the keyboard, you’ll find me playing the guitar, hitting the volleyball court, or getting lost in music. And someday, I hope to explore the world with nothing but a laptop, a backpack, and an endless curiosity for what lies ahead.</p>
        </div>
        <AboutArtwork />
      </div>
      <Journey />
      <WorkProcess />
    </div>
  </section>
}

function AboutArtwork() {
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const art = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!art.current) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .12 })
    observer.observe(art.current)
    return () => observer.disconnect()
  }, [])
  return <div className="editorial-about-art" ref={art}>
    <svg className="about-orbit-guides" viewBox="0 0 400 450" fill="none" aria-hidden="true" focusable="false">
      <defs><pattern id="about-dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#df8a67" fillOpacity=".45"/></pattern></defs>
      <path d="M27 95V29h62m222 0h62v66M27 354v67h62m222 0h62v-67" stroke="#806052"/>
      <path d="M42 58h84v56H42zM272 333h86v55h-86z" fill="url(#about-dots)"/>
      <path d="M36 225h328M200 42v366" stroke="#9d6e59" strokeOpacity=".42" strokeDasharray="2 7"/>
      <circle cx="200" cy="225" r="147" stroke="#9d6e59" strokeOpacity=".25"/>
      <circle cx="200" cy="75" r="2.5" fill="#ff986d"/><circle cx="347" cy="225" r="2.5" fill="#ff986d"/><circle cx="53" cy="225" r="2.5" fill="#ff986d"/>
    </svg>
    <div className="about-orbit-stage" aria-hidden="true">
      <div className="about-orbit" data-moving={visible && !paused}>
        <span className="orbit-gimbal orbit-gimbal--outer"><i/><i/></span>
        <span className="orbit-gimbal orbit-gimbal--middle"><i/><i/></span>
        <span className="orbit-gimbal orbit-gimbal--inner"><i/><i/></span>
      </div>
      <span className="about-orbit-core about-orbit-core--fixed">{'</>'}</span>
    </div>
    <button className="about-orbit-toggle" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume artwork rotation' : 'Pause artwork rotation'}>{paused ? '▶' : 'Ⅱ'}</button>
  </div>
}
