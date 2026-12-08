import { Contact } from './contact'
import { Certifications, Experience } from './credentials-view'
import { Hero } from './landing'
import { About } from './about'
import { Projects } from './projects'
import { Skills } from './toolkit'

export function Home() {
  return <><Hero /><About /><Skills /><Projects /><Experience /><Certifications /><Contact /></>
}
