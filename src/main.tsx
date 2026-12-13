import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import '@fontsource-variable/geist/wght.css'
import '@fontsource-variable/geist-mono/wght.css'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource/allura/latin-400.css'
import './styles.css'
import './editorial.css'
import { PointerRing } from './pointer-ring'
import { Home } from './home'
import { appProjects, appProjectPath } from './project-data'
import { AppCaseStudy } from './projects'
import { Resume } from './resume'
import { Footer, Navbar } from './ui'

const path = window.location.pathname.replace(/\/+$/, '')
const home = path === ''
const project = appProjects.find(({ slug }) => path + '/' === appProjectPath(slug))

function App() {
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <MotionConfig reducedMotion="user">
    <div id="top" />
    <a className="skip-link" href="#main">Skip to content</a>
    <PointerRing />
    <Navbar home={home} caseStudy={Boolean(project)} />
    <main id="main" tabIndex={-1}>
      {home ? <Home /> : path === '/resume' ? <Resume /> : project ? <AppCaseStudy project={project} /> : <section className="section missing-page"><div className="wrap">
        <h1 className="display">Page <em>not found.</em></h1>
        <a className="button button-primary" href="/">Go to homepage</a>
      </div></section>}
    </main>
    <Footer home={home} />
  </MotionConfig>
}

const root = document.getElementById('root')
if (!root) throw new Error('Portfolio root is missing')
createRoot(root).render(<StrictMode><App /></StrictMode>)

