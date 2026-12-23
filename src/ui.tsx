import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { siGithub, siLeetcode } from 'simple-icons'
import { social } from './data'
import './portfolio-contact-footer.css'

export function External(props: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />
}

export function BrandIcon({ icon, size = 19 }: { icon: { path: string; viewBox?: string }; size?: number }) {
  return <svg width={size} height={size} viewBox={icon.viewBox ?? '0 0 24 24'} fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
}

const socialIcons = {
  GitHub: siGithub,
  LinkedIn: {
    // Font Awesome Free 6.7.2, © 2024 Fonticons, Inc., CC BY 4.0 (https://fontawesome.com/license/free).
    // Crop the blank area below the original mark to align it with the other icons.
    viewBox: '0 0 448 448',
    path: 'M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z',
  },
  LeetCode: siLeetcode,
}
const landingSocialNames = ['GitHub', 'LinkedIn'] as const

export function SocialIcon({ name }: { name: keyof typeof socialIcons }) {
  return <BrandIcon icon={socialIcons[name]} />
}

export function SocialLinks() {
  return <nav className="social-links hero-socials" aria-label="Social profiles">
    {landingSocialNames.map(name => (
      <External className="icon-link" key={name} href={social[name]} aria-label={name} title={name}>
        <SocialIcon name={name} />
      </External>
    ))}
  </nav>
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
  const footerSocialNames = ['LinkedIn', 'GitHub', 'X', 'Instagram', 'Linktree'] as const
  return <footer className="site-footer portfolio-footer">
    <div className="wrap">
      <div className="signature-end"><Reveal><a className="footer-signature" href={anchor('home',home)} aria-label="Sourajit Mukherjee, home">Sourajit Mukherjee</a></Reveal></div>
      <div className="footer-grid">
        <nav aria-label="Footer menu"><h2>Menu</h2><div className="footer-links">
          {([['about','About'],['skills','Toolkit'],['projects','Work'],['contact','Contact']] as const).map(([id,label]) => <a key={id} href={anchor(id,home)}>{label}</a>)}
        </div></nav>
        <nav aria-label="Footer social profiles"><h2>Socials</h2><div className="footer-social">
          {footerSocialNames.map(name => <External key={name} href={social[name]}>{name}</External>)}
        </div></nav>
        <div className="portfolio-footer-time"><h2>Local time</h2><LocalTime /></div>
      </div>
      <a href="#top" className="portfolio-footer-top" aria-label="Back to top"><ArrowUp size={20} aria-hidden="true" /></a>
    </div>
  </footer>
}
