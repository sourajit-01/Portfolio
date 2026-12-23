import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { appProjects } from './src/project-data'

const siteUrl = 'https://sourajit-dev.vercel.app/'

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
      const urls = [siteUrl, ...routePages.map(({ path }) => siteUrl + path + '/')]
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n'
      await writeFile(resolve(output, 'sitemap.xml'), sitemap)
      for (const { path, title, description } of routePages) {
        const route = resolve(output, path)
        await mkdir(route, { recursive: true })
        const html = home
          .replace(/<title>.*?<\/title>/, `<title>${escapeAttribute(title)}</title>`)
          .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]+/g, (_, prefix) => prefix + escapeAttribute(description))
          .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]+/g, (_, prefix) => prefix + escapeAttribute(title))
          .replace(/(<link rel="canonical" href=")(https:\/\/[^/"]+)\/"/, (_, prefix) => prefix + siteUrl + path + '/"')
        await writeFile(resolve(route, 'index.html'), html
          .replace(/(<meta property="og:url" content=")[^"]+/, (_, prefix) => prefix + siteUrl + path + '/')
          .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
          .replace(/<noscript>[\s\S]*?<\/noscript>/, () => '<noscript><main><h1>' + escapeAttribute(title) + '</h1><p>' + escapeAttribute(description) + '</p><p><a href="/">Sourajit Mukherjee</a></p></main></noscript>'))
      }
      const missing = home.replace(/<title>.*?<\/title>/, '<title>Page not found | Sourajit Mukherjee</title>')
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
        .replace(/<link rel="canonical"[^>]*>/, '')
        .replace(/<meta property="og:url"[^>]*>/, '')
        .replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><h1>Page not found</h1><a href="/">Go to homepage</a></noscript>')
        .replace('</head>', '<meta name="robots" content="noindex"></head>')
      await writeFile(resolve(output, '404.html'), missing)
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), portfolioRoutes()] })
