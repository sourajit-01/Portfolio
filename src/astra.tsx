import { useEffect } from 'react'
import { Activity, ChevronLeft, Images } from 'lucide-react'
import { astra } from './data'
import { External, SocialIcon, Tags } from './ui'

export function CaseStudy() {
  useEffect(() => { document.title = 'ASTRA CARE Case Study | Sourajit Mukherjee' }, [])
  return <div className="case-page">
    <section className="case-hero dark">
      <div className="wrap">
        <a className="case-back" href="/#projects"><ChevronLeft size={17} /> All projects</a>
        <p className="eyebrow">Project case study</p>
        <h1>ASTRA <em>CARE.</em></h1>
        <p className="lede">{astra.subtitle}</p>
        <div className="actions">
          <External href={astra.github} className="button button-primary"><SocialIcon name="GitHub" /> View public fork</External>
          {astra.demo ? <External href={astra.demo} className="button">Live demo</External> : <span className="case-status">Live demo link pending</span>}
        </div>
        <figure className="case-cover"><img src={astra.cover} alt="Editorial illustration of an astronaut in space" width="1440" height="960" /><figcaption>Concept illustration</figcaption></figure>
      </div>
    </section>
    <div className="case-body wrap">
      <aside className="case-index"><nav aria-label="Case study sections"><p className="micro">On this page</p>
        {['Overview', 'Problem', 'Solution', 'Features', 'Technology', 'Architecture', 'Screenshots'].map((label) => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}
      </nav></aside>
      <div className="case-content">
        <article id="overview"><h2>Project overview</h2><p>{astra.overview}</p><p className="card-note">This case study follows the public prototype. Sourajit’s individual contribution is pending confirmation.</p></article>
        <article id="problem"><h2>Problem statement</h2><p>{astra.problem}</p></article>
        <article id="solution"><h2>Proposed solution</h2><p>{astra.solution}</p></article>
        <article id="features"><h2>Key features</h2><div className="case-feature-grid">
          {astra.features.map(([title, description]) => <div key={title}><Activity size={21} /><h3>{title}</h3><p>{description}</p></div>)}
        </div></article>
        <article id="technology"><h2>Technology stack</h2><Tags items={astra.stack} /></article>
        <article id="architecture"><h2>Architecture</h2><ol className="architecture">
          {astra.architecture.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ol></article>
        <article id="screenshots"><h2>Screenshots</h2>{astra.screenshots.length
          ? <div className="screenshots">{astra.screenshots.map(({ src, alt }) => <img src={src} alt={alt} loading="lazy" key={src} />)}</div>
          : <div className="screenshot-placeholder"><Images size={28} strokeWidth={1.4} /><p>Project screenshots pending</p></div>}
        </article>
        <a className="button" href="/#projects"><ChevronLeft size={17} /> Back to projects</a>
      </div>
    </div>
  </div>
}


