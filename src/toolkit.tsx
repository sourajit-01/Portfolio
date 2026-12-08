import { useState } from 'react'
import { ArrowUpRight, Binary, Braces, Code2, Database, Layers3, Monitor, Network, PanelsTopLeft, Smartphone, Waypoints, Wrench } from 'lucide-react'
import {
  siAndroidstudio, siC, siCplusplus, siCss, siDart, siEjs, siExpress, siFirebase,
  siFlutter, siGit, siGithub, siHtml5, siJavascript, siJetpackcompose, siKotlin, siMongodb, siNextdotjs,
  siNodedotjs, siOpenjdk, siPostgresql, siPostman, siReact, siRedis, siSpringboot, siSupabase,
  siTailwindcss, siTypescript,
} from 'simple-icons'
import { social } from './data'
import { BrandIcon, External, Reveal } from './ui'
import './portfolio-toolkit.css'

// Technical skills from the supplied résumés and requested portfolio updates.
const categories = [
  { id: 'languages', label: 'Languages', icon: Braces, items: ['C++', 'C', 'Dart', 'JavaScript', 'TypeScript', 'Java', 'HTML5', 'CSS3'] },
  { id: 'web', label: 'Web development', icon: PanelsTopLeft, items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot', 'Tailwind CSS', 'EJS', 'REST APIs'] },
  { id: 'databases', label: 'Databases', icon: Database, items: ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase', 'Cloud Firestore'] },
  { id: 'app', label: 'App development', icon: Smartphone, items: ['Flutter', 'Java', 'Kotlin', 'Jetpack Compose', 'Firebase Authentication', 'Supabase'] },
  { id: 'tools', label: 'Developer tools', icon: Wrench, items: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Postman'] },
  { id: 'fundamentals', label: 'Fundamentals', icon: Binary, items: ['Data structures & algorithms', 'Object-oriented programming', 'Operating systems', 'Computer networks', 'DBMS'] },
] as const

const brands: Record<string, { path: string; hex: string }> = {
  'C++': siCplusplus, C: siC, Dart: siDart, JavaScript: siJavascript, TypeScript: siTypescript, Java: siOpenjdk,
  HTML5: siHtml5, CSS3: siCss, 'React.js': siReact, 'Next.js': siNextdotjs, 'Node.js': siNodedotjs,
  'Express.js': siExpress, 'Spring Boot': siSpringboot, 'Tailwind CSS': siTailwindcss, EJS: siEjs,
  Flutter: siFlutter, Kotlin: siKotlin, 'Jetpack Compose': siJetpackcompose, 'Firebase Authentication': siFirebase, MongoDB: siMongodb, PostgreSQL: siPostgresql,
  Redis: siRedis, Firebase: siFirebase, 'Cloud Firestore': siFirebase, Git: siGit, GitHub: siGithub,
  'Android Studio': siAndroidstudio, Postman: siPostman, Supabase: siSupabase,
}
const subjectIcons = {
  'REST APIs': Network, 'VS Code': Code2,
  'Data structures & algorithms': Waypoints,
  'Object-oriented programming': Layers3, 'Operating systems': Monitor, 'Computer networks': Network,
  DBMS: Database,
}

function SkillIcon({ name }: { name: string }) {
  const logo = brands[name]
  const Icon = subjectIcons[name as keyof typeof subjectIcons] ?? Braces
  const color = name === 'VS Code' ? '#007ACC' : logo?.hex.toUpperCase() === '000000' || logo?.hex.toUpperCase() === '181717' ? '#f4ebdb' : logo ? '#' + logo.hex : undefined
  return <span className="portfolio-skill-icon" style={{ color }}>{logo ? <BrandIcon icon={logo} size={22} /> : <Icon size={22} strokeWidth={1.6} aria-hidden="true" />}</span>
}

export function Skills() {
  const [active, setActive] = useState<string>('all')
  const filtered = active === 'all' ? categories : categories.filter(({ id }) => id === active)
  return <section id="skills" className="section dark portfolio-toolkit" aria-labelledby="skills-title">
    <div className="wrap">
      <Reveal className="portfolio-toolkit-heading">
        <div><p className="eyebrow">Skills &amp; practice</p><h2 className="display" id="skills-title">My <em>toolkit.</em></h2></div>
        <p className="portfolio-toolkit-description">The tools I use to build mobile and full-stack web applications, plus the computer science fundamentals I practice along the way.</p>
      </Reveal>
      <div className="portfolio-toolkit-filters" role="group" aria-label="Filter toolkit">
        {[{ id: 'all', label: 'All categories' }, ...categories].map(({ id, label }) =>
          <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>{label}</button>
        )}
      </div>
      <div className={`portfolio-toolkit-grid${active !== 'all' ? ' single' : ''}`}>
        {filtered.map(({ id, label, icon: Icon, items }) => <article className="portfolio-skill-panel" key={id} aria-labelledby={`toolkit-category-${id}`}>
          <div className="portfolio-skill-heading"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /><h3 id={`toolkit-category-${id}`}>{label}</h3><span>{String(items.length).padStart(2, '0')} SKILLS</span></div>
          <ul className="portfolio-skill-list" role="list">{items.map(item => <li key={item}><SkillIcon name={item} /><span>{item}</span></li>)}</ul>
        </article>)}
      </div>
      <Reveal className="portfolio-practice">
        <div><h3 className="subdisplay">Problem <em>solving.</em></h3><p>I practice data structures and algorithms on LeetCode.</p></div>
        <External className="portfolio-practice-link" href={social.LeetCode}>LeetCode <ArrowUpRight size={18} aria-hidden="true" /></External>
      </Reveal>
    </div>
  </section>
}
