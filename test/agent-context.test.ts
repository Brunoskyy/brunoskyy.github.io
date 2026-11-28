import { describe, expect, it } from 'vitest'

import { llmsTxt, projectContext, totalStars } from '../src/lib/agent-context'
import { toProjectView, type RepoMeta } from '../src/lib/github'

const owner = { name: 'Artur Bruno', url: 'https://brunoskyy.github.io' }
const base = {
  repo: 'switchboard',
  name: 'Switchboard',
  description: 'Feature flags.',
  interesting: 'The engine never throws.',
  stack: ['Next.js', 'Postgres'],
}
const meta = (stars: number): RepoMeta => ({
  name: 'r',
  description: null,
  url: 'https://github.com/Brunoskyy/r',
  homepage: null,
  stars,
  language: null,
  pushedAt: '2026-01-01T00:00:00Z',
})

describe('projectContext', () => {
  it('carries the page facts and the repository link', () => {
    const text = projectContext(toProjectView(base, null), owner)
    expect(text).toContain('# Switchboard')
    expect(text).toContain('The part worth reading: The engine never throws.')
    expect(text).toContain('Stack: Next.js, Postgres')
    expect(text).toContain('Repository: https://github.com/Brunoskyy/switchboard')
  })

  it('says a private project is private and gives no repository link', () => {
    const text = projectContext(toProjectView({ ...base, private: true }, null), owner)
    expect(text).toContain('Status: private repository.')
    expect(text).not.toContain('Repository:')
  })
})

describe('totalStars', () => {
  it('adds projects and repos, counting missing metadata as zero', () => {
    const projects = [toProjectView(base, meta(3)), toProjectView(base, null)]
    expect(totalStars(projects, [meta(2), meta(0)])).toBe(5)
  })
})

describe('llmsTxt', () => {
  it('starts with the name and a summary line, then lists projects', () => {
    const text = llmsTxt({
      owner: {
        ...owner,
        email: 'a@b.c',
        linkedin: 'https://linkedin.com/in/x',
        github: 'https://github.com/Brunoskyy',
        location: 'Fortaleza, Brazil',
      },
      projects: [toProjectView(base, null)],
      experience: [],
      repos: [],
    })
    const lines = text.split('\n')
    expect(lines[0]).toBe('# Artur Bruno')
    expect(lines[2].startsWith('> ')).toBe(true)
    expect(text).toContain(
      '- [Switchboard](https://github.com/Brunoskyy/switchboard): Feature flags.',
    )
    expect(text).not.toContain('## Optional')
  })
})

describe('llmsTxt private projects', () => {
  it('keeps the private marker when a private project links to a live demo', () => {
    const text = llmsTxt({
      owner: {
        ...owner,
        email: 'a@b.c',
        linkedin: 'https://linkedin.com/in/x',
        github: 'https://github.com/Brunoskyy',
        location: 'Fortaleza, Brazil',
      },
      projects: [toProjectView({ ...base, private: true, live: 'https://demo.example' }, null)],
      experience: [],
      repos: [],
    })
    expect(text).toContain('- [Switchboard](https://demo.example) (private): ')
  })
})
