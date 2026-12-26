import { execFileSync } from 'child_process'
import fs from 'fs'
import path from 'path'
import type { LoadContext, Plugin } from '@docusaurus/types'

export interface RecentRecipe {
  id: string
  title: string
  date: string
}

const RECIPE_DIRS = [
  'docs/baking',
  'docs/sweet',
  'docs/savoury',
  'docs/drinks',
]

const MAX_RECIPES = 6

function parseFrontmatterTitle(filePath: string): string | null {
  const content = fs.readFileSync(filePath, 'utf8')
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!fmMatch) {
    return null
  }
  const titleMatch = fmMatch[1].match(/^title:\s*(.+)$/m)
  if (!titleMatch) {
    return null
  }
  return titleMatch[1].trim().replace(/^["']|["']$/g, '')
}

function fallbackTitleFromId(id: string): string {
  const base = path.basename(id)
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
}

function listRecipeFiles(siteDir: string): string[] {
  const files: string[] = []
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) {
      return
    }
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
      } else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
        files.push(path.relative(siteDir, full).split(path.sep).join('/'))
      }
    }
  }
  for (const relDir of RECIPE_DIRS) {
    walk(path.join(siteDir, relDir))
  }
  return files
}

function getRecentRecipes(siteDir: string, limit: number): RecentRecipe[] {
  // Map historical path -> current path on disk so renames preserve original add dates.
  const tracked = new Map<string, string>()
  for (const relPath of listRecipeFiles(siteDir)) {
    tracked.set(relPath, relPath)
  }

  // Account for any staged renames not yet committed.
  try {
    const staged = execFileSync(
      'git',
      ['diff', '--cached', '-M', '--name-status', '--', 'docs'],
      { cwd: siteDir, encoding: 'utf8' }
    )
    for (const rawLine of staged.split(/\r?\n/)) {
      const parts = rawLine.trim().split('\t')
      if (parts[0]?.startsWith('R') && parts.length === 3) {
        const [, oldPath, newPath] = parts
        const current = tracked.get(newPath)
        if (current) {
          tracked.delete(newPath)
          tracked.set(oldPath, current)
        }
      }
    }
  } catch {
    // Ignore if git index diff is unavailable.
  }

  let output = ''
  try {
    output = execFileSync(
      'git',
      ['log', '-M', '--name-status', '--format=COMMIT:%cI', '--', 'docs'],
      { cwd: siteDir, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }
    )
  } catch {
    return []
  }

  const addedDates = new Map<string, string>()
  let currentDate = ''

  for (const rawLine of output.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line) {
      continue
    }
    if (line.startsWith('COMMIT:')) {
      currentDate = line.slice('COMMIT:'.length)
      continue
    }

    const parts = line.split('\t')
    const status = parts[0]
    if (!status) {
      continue
    }

    if (status.startsWith('R') && parts.length === 3) {
      const [, oldPath, newPath] = parts
      const current = tracked.get(newPath)
      if (current) {
        tracked.delete(newPath)
        tracked.set(oldPath, current)
      }
    } else if (status === 'A' && parts.length === 2) {
      const filePath = parts[1]
      const current = tracked.get(filePath)
      if (current) {
        addedDates.set(current, currentDate)
        tracked.delete(filePath)
        if (tracked.size === 0) {
          break
        }
      }
    }
  }

  const sorted = [...addedDates.entries()]
    .sort(([, dateA], [, dateB]) => dateB.localeCompare(dateA))
    .slice(0, limit)

  return sorted.map(([relPath, date]) => {
    const fullPath = path.join(siteDir, relPath)
    const id = relPath.replace(/^docs\//, '').replace(/\.mdx?$/, '')
    const title = parseFrontmatterTitle(fullPath) ?? fallbackTitleFromId(id)
    return { id, title, date }
  })
}

export default function recentRecipesPlugin(
  context: LoadContext
): Plugin<RecentRecipe[]> {
  return {
    name: 'recent-recipes',
    async loadContent() {
      return getRecentRecipes(context.siteDir, MAX_RECIPES)
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content)
    },
  }
}
