import { useRef } from 'react'
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { LocalTime, ScrollCue } from './ui'

export function Hero() {
  const hero = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -45])
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 62])
  const titleMotion = {
    initial: reduce ? false as const : { y: '90%', opacity: 0 },
    animate: { y: '0%', opacity: 1 },
  }
  return <section id="home" className="hero" ref={hero} aria-labelledby="hero-title">
    <div className="hero-grid-bg" aria-hidden="true" />
    <motion.div className="hero-depth" aria-hidden="true" style={reduce ? undefined : {y:backdropY}}>
      <div className="hero-contour hero-contour--left"><div>{Array.from({length:8}, (_, i) => <i key={i} style={{transform: `translateZ(${i * 16 - 56}px) scale(${1 - i * .042})`}} />)}</div></div>
      <div className="hero-contour hero-contour--right"><div>{Array.from({length:8}, (_, i) => <i key={i} style={{transform: `translateZ(${i * 15 - 52}px) scale(${1 - i * .041})`}} />)}</div></div>
    </motion.div>
    <div className="hero-layout hero-layout--type wide-wrap">
      <motion.div className="hero-body" style={reduce ? undefined : {y:titleY}}>
        <h1 id="hero-title"><span className="name-line"><motion.span {...titleMotion} transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}>Sourajit</motion.span></span>{' '}
          <span className="name-line surname-line"><motion.em {...titleMotion} transition={{ duration: .78, delay: .09, ease: [0.22, 1, 0.36, 1] }}>Mukherjee<span>.</span></motion.em></span>
        </h1>
        <motion.div initial={reduce ? false : {y:10, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:.5, delay:reduce ? 0 : .27}}>
          <p className="hero-summary">I’m a second-year computer science student at KIIT.<br/>I build in C++ to understand what happens behind the screen.</p>
          <div className="actions hero-actions">
            <a className="button button-primary hero-projects" href="#projects">Projects <ArrowDown size={15} aria-hidden="true"/></a>
            <a className="button hero-contact" href="#contact">Contact <ArrowUpRight size={16} aria-hidden="true"/></a>
            <a className="button hero-resume" href="/Sourajit-Mukherjee-Resume.pdf" target="_blank" rel="noreferrer" aria-label="Résumé, view PDF in a new tab">Résumé <FileText size={15} aria-hidden="true"/></a>
          </div>
        </motion.div>
      </motion.div>
    </div>
    <div className="hero-bottom wide-wrap">
      <LocalTime/>
      <ScrollCue/>
    </div>
  </section>
}
