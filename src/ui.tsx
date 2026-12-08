import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Linkedin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { siGithub, siLeetcode } from 'simple-icons'
import { social } from './data'
import './portfolio-contact-footer.css'

export function External(props: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />
}

export function BrandIcon({ icon, size = 19 }: { icon: { path: string }; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
}

export function SocialIcon({ name }: { name: keyof typeof social }) {
  if (name === 'GitHub') return <BrandIcon icon={siGithub} />
  if (name === 'LeetCode') return <BrandIcon icon={siLeetcode} />
  return <Linkedin size={19} aria-hidden="true" />
}

export function SocialLinks() {
  return <div className="social-links" aria-label="Social profiles">
    {Object.entries(social).map(([name, url]) => (
      <External className="icon-link" key={name} href={url} aria-label={name} title={name}>
        <SocialIcon name={name as keyof typeof social} />
      </External>
    ))}
  </div>
}

export function anchor(id: string, home: boolean) {
  return (home ? '' : '/') + '#' + id
}

const mainLinks = [['about','About'],['skills','Skills'],['projects','Projects'],['contact','Contact']] as const

export function Navbar({ home, caseStudy }: { home: boolean; caseStudy: boolean }) {
  return <header className="site-header">
    <div className="header-inner">
      <a className="wordmark" href={anchor('home',home)}><span aria-hidden="true">©</span> sourajit</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {mainLinks.map(([id,label]) => <a key={id} href={anchor(id,home)} className={id==='contact' ? 'header-contact' : undefined} aria-current={caseStudy&&id==='projects' ? 'location' : undefined}>
          {label}{ id==='contact' && <ArrowUpRight size={14} aria-hidden="true"/>}
        </a>)}
      </nav>
    </div>
  </header>
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className={className}
    initial={reduced ? false : { y: 16, opacity: 0.58 }}
    whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.62, ease: 'easeOut' }}>{children}</motion.div>
}

export function Section({ id, label, title, emphasis, children, className = '' }: {
  id: string; label?: string; title: string; emphasis?: string; children: ReactNode; className?: string
}) {
  return <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
    <div className="wrap">
      <Reveal>
        {label && <p className="eyebrow">{label}</p>}
        <h2 className="display" id={`${id}-title`}>{title}{emphasis && <> <em>{emphasis}</em></>}</h2>
      </Reveal>
      {children}
    </div>
  </section>
}

export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" role="list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

const indiaTime = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true })

export function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  return <time className="local-time" dateTime={now.toISOString()} title="Local time in India">
    <i aria-hidden="true"/> IST {indiaTime.format(now).toUpperCase()}
  </time>
}

export function ScrollCue() {
  return <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
}

export function Footer({ home }: { home: boolean }) {
  const socialLinks = [
    ['LinkedIn','https://www.linkedin.com/in/sourajit-mukherjee-479253354/'],
    ['GitHub','https://github.com/sourajit-01'],
    ['X','https://x.com/sourajit_01'],
    ['Instagram','https://www.instagram.com/sourajit.01/'],
  ] as const
  return <footer className="site-footer portfolio-footer">
    <div className="wrap">
      <div className="signature-end"><Reveal><a className="footer-signature" href={anchor('home',home)} aria-label="Sourajit Mukherjee, home">Sourajit Mukherjee</a></Reveal></div>
      <div className="footer-grid">
        <nav aria-label="Footer menu"><h2>Menu</h2><div className="footer-links">
          {([['about','About'],['skills','Toolkit'],['projects','Work'],['contact','Contact']] as const).map(([id,label]) => <a key={id} href={anchor(id,home)}>{label}</a>)}
        </div></nav>
        <nav aria-label="Footer social profiles"><h2>Socials</h2><div className="footer-social">
          {socialLinks.map(([name,url]) => <External key={name} href={url}>{name}</External>)}
        </div></nav>
        <div className="portfolio-footer-time"><h2>Local time</h2><LocalTime /></div>
      </div>
      <a href="#top" className="portfolio-footer-top" aria-label="Back to top"><ArrowUp size={20} aria-hidden="true" /></a>
    </div>
  </footer>
}
