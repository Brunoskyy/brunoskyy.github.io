import type { Experience } from '@/data/projects'

import type { ProjectView, RepoMeta } from './github'

interface Owner {
  name: string
  url: string
}

/**
 * Plain-text brief of one project, written to be pasted into an AI agent.
 * Only facts already on the page: nothing here is generated.
 */
export function projectContext(project: ProjectView, owner: Owner): string {
  const status = project.wip ? 'in progress' : project.private ? 'private repository' : null
  const lines = [
    `# ${project.name}`,
    '',
    `A project by ${owner.name} (${owner.url}).${status ? ` Status: ${status}.` : ''}`,
    '',
    `What it is: ${project.description}`,
    '',
    `The part worth reading: ${project.interesting}`,
    '',
    `Stack: ${project.stack.join(', ')}`,
  ]
  const links = [
    project.href && `Repository: ${project.href}`,
    project.live && `Live: ${project.live}`,
  ].filter(Boolean)
  if (links.length) lines.push('', ...(links as string[]))
  lines.push(
    '',
    'Use this as context. Help me understand the design decisions and trade-offs in this project, and suggest questions I could ask the author about it.',
  )
  return lines.join('\n')
}

/** Sum of stars across every repository the page lists. Missing metadata counts as zero. */
export function totalStars(projects: readonly ProjectView[], repos: readonly RepoMeta[]): number {
  return (
    projects.reduce((n, p) => n + (p.meta?.stars ?? 0), 0) + repos.reduce((n, r) => n + r.stars, 0)
  )
}

/** The site as markdown for agents, following the llms.txt convention (https://llmstxt.org). */
export function llmsTxt(input: {
  owner: Owner & { email: string; linkedin: string; github: string; location: string }
  projects: readonly ProjectView[]
  experience: readonly Experience[]
  repos: readonly RepoMeta[]
}): string {
  const { owner, projects, experience, repos } = input
  const out = [
    `# ${owner.name}`,
    '',
    `> Senior fullstack engineer in ${owner.location}. React and TypeScript on the front, Node, Python and Go behind it, AWS underneath. The projects below are built end to end, tested and documented.`,
    '',
    `Site: ${owner.url} · GitHub: ${owner.github} · LinkedIn: ${owner.linkedin} · Email: ${owner.email}`,
    '',
    '## Projects',
    '',
  ]
  for (const p of projects) {
    const link = p.href ?? p.live
    const name = link ? `[${p.name}](${link})` : p.name
    const head = `${name}${p.private ? ' (private)' : ''}`
    out.push(`- ${head}: ${p.description} ${p.interesting} Stack: ${p.stack.join(', ')}.`)
  }
  out.push('', '## Experience', '')
  for (const e of experience) {
    const period = e.period ? ` (${e.period})` : ''
    out.push(`- ${e.role} at ${e.company}${period}: ${e.about}${e.did ? ` ${e.did}` : ''}`)
    for (const g of e.engagements ?? []) {
      out.push(`  - ${g.client} (${g.period}): ${g.about}`)
    }
  }
  if (repos.length) {
    out.push('', '## Optional', '')
    for (const r of repos) {
      out.push(`- [${r.name}](${r.url})${r.description ? `: ${r.description}` : ''}`)
    }
  }
  return out.join('\n') + '\n'
}
