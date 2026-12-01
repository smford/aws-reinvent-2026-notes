import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'
import { defineConfig, type DefaultTheme } from 'vitepress'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const docsDir = path.resolve(__dirname, '..')
const sessionsDir = path.join(docsDir, 'sessions')

const DAY_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const
const DAY_LABELS: Record<string, string> = {
  monday: 'Monday · Nov 30',
  tuesday: 'Tuesday · Dec 1',
  wednesday: 'Wednesday · Dec 2',
  thursday: 'Thursday · Dec 3',
  friday: 'Friday · Dec 4',
}

function getOrderedDays(): string[] {
  if (!fs.existsSync(sessionsDir)) return []

  const existingDirs = fs
    .readdirSync(sessionsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)

  return [
    ...DAY_ORDER.filter((day) => existingDirs.includes(day)),
    ...existingDirs.filter((dir) => !DAY_ORDER.includes(dir as (typeof DAY_ORDER)[number])).sort(),
  ]
}

function buildDaysNav(): DefaultTheme.NavItem {
  const days = getOrderedDays()
  if (days.length <= 1) {
    const day = days[0] || 'monday'
    return {
      text: day.charAt(0).toUpperCase() + day.slice(1),
      link: `/sessions/${day}/`,
    }
  }

  return {
    text: 'Days',
    items: days.map((day) => ({
      text: DAY_LABELS[day] || day.charAt(0).toUpperCase() + day.slice(1),
      link: `/sessions/${day}/`,
    })),
  }
}

/**
 * Automatically builds the Sessions sidebar from docs/sessions/<day>/*.md
 * so new conference notes appear in navigation without editing config.
 */
function buildSessionsSidebar(): DefaultTheme.SidebarItem[] {
  const groups: DefaultTheme.SidebarItem[] = [
    {
      text: 'Conference Sessions',
      items: [{ text: 'All Sessions', link: '/sessions/' }],
    },
  ]

  const orderedDays = getOrderedDays()

  for (const day of orderedDays) {
    const dayPath = path.join(sessionsDir, day)
    const files = fs
      .readdirSync(dayPath)
      .filter((file) => file.endsWith('.md') && file !== 'index.md')
      .sort()

    const items: DefaultTheme.SidebarItem[] = []

    if (fs.existsSync(path.join(dayPath, 'index.md'))) {
      items.push({
        text: 'Day Overview',
        link: `/sessions/${day}/`,
      })
    }

    const sessionItems = files
      .map((file) => {
        const fullPath = path.join(dayPath, file)
        const raw = fs.readFileSync(fullPath, 'utf-8')
        const { data } = matter(raw)
        const slug = file.replace(/\.md$/, '')
        return {
          order: typeof data.order === 'number' ? data.order : 999,
          text: (data.shortTitle as string) || (data.title as string) || slug,
          link: `/sessions/${day}/${slug}`,
        }
      })
      .sort((a, b) => a.order - b.order || a.text.localeCompare(b.text))
      .map(({ text, link }) => ({ text, link }))

    items.push(...sessionItems)

    if (items.length > 0) {
      const label = DAY_LABELS[day] || day.charAt(0).toUpperCase() + day.slice(1)
      groups.push({
        text: label,
        collapsed: false,
        items,
      })
    }
  }

  return groups
}

export default defineConfig({
  title: 're:Invent 2026 Notes',
  description: 'Structured SRE & engineering notes from AWS re:Invent 2026 sessions.',
  lang: 'en-US',
  base: '/aws-reinvent-2026-notes/',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/aws-reinvent-2026-notes/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#131922' }],
  ],

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    lineNumbers: false,
    config(md) {
      const defaultFence = md.renderer.rules.fence?.bind(md.renderer.rules)
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const lang = token.info.trim()
        if (lang === 'mermaid' || lang === 'mmd') {
          return `<MermaidDiagram code="${encodeURIComponent(token.content)}" />\n`
        }
        return defaultFence
          ? defaultFence(tokens, idx, options, env, self)
          : self.renderToken(tokens, idx, options)
      }
    },
  },

  vite: {
    optimizeDeps: {
      include: ['mermaid'],
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 're:Invent 2026 Notes',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Sessions', link: '/sessions/' },
      buildDaysNav(),
      { text: 'Note Workflow', link: '/guide/workflow' },
    ],

    sidebar: {
      '/sessions/': buildSessionsSidebar(),
      '/guide/': [
        {
          text: 'Publishing Guide',
          items: [
            { text: 'Raw-to-Polished Workflow', link: '/guide/workflow' },
            { text: 'Browse All Sessions', link: '/sessions/' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/smford/aws-reinvent-2026-notes' },
    ],

    editLink: {
      pattern: 'https://github.com/smford/aws-reinvent-2026-notes/edit/main/docs/:path',
      text: 'Edit this note on GitHub',
    },

    footer: {
      message: 'Captured live in Las Vegas · Built with VitePress',
      copyright: 'AWS re:Invent 2026 Engineering Notes',
    },
  },
})
