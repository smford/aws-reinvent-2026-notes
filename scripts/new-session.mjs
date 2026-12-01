#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const DAYS = {
  monday: { label: 'Monday', order: 1, date: '2026-11-30' },
  tuesday: { label: 'Tuesday', order: 2, date: '2026-12-01' },
  wednesday: { label: 'Wednesday', order: 3, date: '2026-12-02' },
  thursday: { label: 'Thursday', order: 4, date: '2026-12-03' },
  friday: { label: 'Friday', order: 5, date: '2026-12-04' },
}

function parseArgs(argv) {
  const args = {}
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i]
    if (token.startsWith('--')) {
      const key = token.slice(2)
      const next = argv[i + 1]
      if (!next || next.startsWith('--')) {
        args[key] = true
      } else {
        args[key] = next
        i++
      }
    }
  }
  return args
}

const args = parseArgs(process.argv.slice(2))
const dayKey = String(args.day || '').toLowerCase()
const slug = String(args.slug || '')
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-|-$/g, '')
const title = String(args.title || 'Untitled Session')
const track = String(args.track || 'Cloud Architecture')

if (!DAYS[dayKey] || !slug) {
  console.error(
    'Usage: npm run new:session -- --day <monday|tuesday|wednesday|thursday|friday> --slug <kebab-slug> --title "Session Title" [--track "Track"]'
  )
  process.exit(1)
}

const dayMeta = DAYS[dayKey]
const dayDir = path.resolve('docs/sessions', dayKey)
fs.mkdirSync(dayDir, { recursive: true })

const existingCount = fs
  .readdirSync(dayDir)
  .filter((f) => f.endsWith('.md') && f !== 'index.md').length

const dayIndexPath = path.join(dayDir, 'index.md')
if (!fs.existsSync(dayIndexPath)) {
  const dayIndex = `---
title: "${dayMeta.label} · ${dayMeta.date}"
description: Overview and session notes from ${dayMeta.label} at AWS re:Invent 2026.
---

# ${dayMeta.label} · ${dayMeta.date}

Key themes and takeaways from ${dayMeta.label} sessions.

## Sessions Captured

<SessionDirectory day-filter="${dayMeta.label}" :show-filters="false" />
`
  fs.writeFileSync(dayIndexPath, dayIndex, 'utf-8')
  console.log(`Created ${path.relative(process.cwd(), dayIndexPath)}`)
}

const sessionPath = path.join(dayDir, `${slug}.md`)
if (fs.existsSync(sessionPath)) {
  console.error(`Error: ${sessionPath} already exists.`)
  process.exit(1)
}

const template = `---
title: "${title}"
shortTitle: "${title}"
day: ${dayMeta.label}
dayOrder: ${dayMeta.order}
order: ${existingCount + 1}
date: "${dayMeta.date}"
track: ${track}
tags:
  - AWS
summary: "Concise 1-2 sentence summary of the session."
rawSource: raw/${dayKey}.md
---

# ${title}

## Key Context

- ...

## Main Takeaways

- ...

## SRE & Engineering Takeaways

::: tip Actionable Patterns
- ...
:::
`

fs.writeFileSync(sessionPath, template, 'utf-8')
console.log(`Created ${path.relative(process.cwd(), sessionPath)}`)
