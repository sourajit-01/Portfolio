import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { appProjects } from './src/project-data'

const routePages = [
  ...appProjects.map(({ slug, name, description }) => ({
    path: `projects/${slug}`,
    title: `${name} Case Study | Sourajit Mukherjee`,
    description,
  })),
  {
    path: 'resume',
    title: 'Résumé | Sourajit Mukherjee',
    description: 'View or download Sourajit Mukherjee’s résumé.',
  },
]

function escapeAttribute(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function portfolioRoutes(): Plugin {
  return {
    name: 'portfolio-routes',
    apply: 'build',
    async closeBundle() {
      const output = resolve('dist')
      const home = await readFile(resolve(output, 'index.html'), 'utf8')
      for (const { path, title, description } of routePages) {
        const route = resolve(output, path)
        await mkdir(route, { recursive: true })
        const html = home
          .replace(/<title>.*?<\/title>/, `<title>${escapeAttribute(title)}</title>`)
          .replace(/(<meta (?:name|property)="(?:description|og:description)" content=")[^"]+/g, `$1${escapeAttribute(description)}`)
          .replace(/(<meta property="og:title" content=")[^"]+/, `$1${escapeAttribute(title)}`)
          .replace(/(<link rel="canonical" href=")(https:\/\/[^/"]+)\/"/, `$1$2/${path}/"`)
        await writeFile(resolve(route, 'index.html'), html)
      }
      const missing = home.replace(/<title>.*?<\/title>/, '<title>Page not found | Sourajit Mukherjee</title>')
        .replace('</head>', '<meta name="robots" content="noindex"></head>')
      await writeFile(resolve(output, '404.html'), missing)
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), portfolioRoutes()] })
