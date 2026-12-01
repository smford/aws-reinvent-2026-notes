import { createContentLoader } from 'vitepress'

export interface SessionEntry {
  title: string
  shortTitle?: string
  url: string
  day: string
  dayOrder: number
  order: number
  date: string
  track: string
  level?: string | number
  tags: string[]
  summary: string
  rawSource?: string
}

declare const data: SessionEntry[]
export { data }

export default createContentLoader('sessions/*/*.md', {
  excerpt: false,
  transform(rawData): SessionEntry[] {
    return rawData
      .filter((page) => !page.url.endsWith('/'))
      .map((page) => {
        const fm = page.frontmatter || {}
        return {
          title: String(fm.title || 'Untitled Session'),
          shortTitle: fm.shortTitle ? String(fm.shortTitle) : undefined,
          url: page.url,
          day: String(fm.day || 'Unscheduled'),
          dayOrder: typeof fm.dayOrder === 'number' ? fm.dayOrder : 99,
          order: typeof fm.order === 'number' ? fm.order : 99,
          date: String(fm.date || ''),
          track: String(fm.track || 'General'),
          level: fm.level,
          tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
          summary: String(fm.summary || ''),
          rawSource: fm.rawSource ? String(fm.rawSource) : undefined,
        }
      })
      .sort((a, b) => a.dayOrder - b.dayOrder || a.order - b.order || a.title.localeCompare(b.title))
  },
})
