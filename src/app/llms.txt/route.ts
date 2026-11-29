import { experience, featured, otherWork, profile } from '@/data/projects'
import { llmsTxt } from '@/lib/agent-context'
import { loadProjects, loadRepos } from '@/lib/github'

// Written once at build time, like the page, so it ships as a plain file.
export const dynamic = 'force-static'

export async function GET() {
  const [projects, repos] = await Promise.all([loadProjects(featured), loadRepos(otherWork)])
  const body = llmsTxt({
    owner: { ...profile, github: `https://github.com/${profile.login}` },
    projects,
    experience,
    repos,
  })
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
