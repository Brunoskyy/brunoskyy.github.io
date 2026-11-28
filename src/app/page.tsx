import Link from 'next/link'

import { CopyEmail } from '@/components/copy-email'
import { ExperienceRow } from '@/components/experience-row'
import { Reveal } from '@/components/motion/reveal'
import { ScrambleText } from '@/components/motion/scramble-text'
import { Timeline } from '@/components/motion/timeline'
import { WordsIn } from '@/components/motion/words-in'
import { ProjectCard } from '@/components/project-card'
import { RepoRow } from '@/components/repo-row'
import { Section } from '@/components/section'
import { ThemeToggle } from '@/components/theme-toggle'
import { experience, featured, otherWork, profile } from '@/data/projects'
import { totalStars } from '@/lib/agent-context'
import { loadProjects, loadRepos } from '@/lib/github'

export default async function Home() {
  const [projects, repos] = await Promise.all([loadProjects(featured), loadRepos(otherWork)])
  const github = `https://github.com/${profile.login}`
  const stars = totalStars(projects, repos)

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
      <a
        href="#featured"
        className="focus:bg-surface sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:px-3 focus:py-2"
      >
        Skip to projects
      </a>

      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-sm">
        <Link href="/" className="font-medium whitespace-nowrap">
          {profile.name}
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Sections">
            <ul className="text-muted flex gap-3 sm:gap-5">
              <li>
                <a href="#featured" className="hover:text-ink">
                  Work
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-ink">
                  Experience
                </a>
              </li>
              <li>
                <a href="#other" className="hover:text-ink">
                  Older
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-ink">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          {stars > 0 && (
            <a
              href={`${github}?tab=repositories&sort=stargazers`}
              className="text-muted hover:text-ink font-mono text-xs whitespace-nowrap"
              aria-label={`${stars} stars on GitHub`}
            >
              ★ {stars}
            </a>
          )}
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="pt-16 sm:pt-28" aria-labelledby="intro">
          <ScrambleText
            text={`Senior fullstack engineer · ${profile.location}`}
            className="text-muted mb-5 font-mono text-xs"
          />
          <WordsIn
            id="intro"
            text="Software that holds up under load, and under review."
            className="display max-w-[14ch] text-[2.6rem] leading-[1.02] text-balance sm:text-6xl"
          />
          <Reveal onMount delay={0.75}>
            <p className="text-muted mt-7 max-w-prose text-base leading-relaxed sm:text-lg">
              I work across the stack: React and TypeScript on the front, Node, Python and Go behind
              it, AWS underneath. Lately that means breaking a monolith into services, moving an API
              edge to AWS, and rebuilding a legacy back office in React. The projects below are mine
              end to end, tested and documented.
            </p>
            <ul className="mt-8 flex gap-5 text-sm">
              <li>
                <a href={github} className="prose-link">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} className="prose-link" rel="me noopener">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="prose-link">
                  Email
                </a>
              </li>
            </ul>
          </Reveal>
        </section>

        <Section index="01" title="Projects" id="featured">
          <div className="border-line border-t">
            {projects.map((p) => (
              <Reveal key={p.repo}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Section>

        <Section index="02" title="Experience" id="experience">
          <Timeline>
            {experience.map((e) => (
              <ExperienceRow key={e.company} item={e} />
            ))}
          </Timeline>
        </Section>

        <Section index="03" title="Older work" id="other">
          {repos.length > 0 ? (
            <ul className="border-line border-t">
              {repos.map((r) => (
                <RepoRow key={r.name} repo={r} />
              ))}
            </ul>
          ) : (
            <p className="text-muted text-sm">
              Older repositories are listed from GitHub at build time. See{' '}
              <a href={github} className="prose-link">
                the profile
              </a>{' '}
              in the meantime.
            </p>
          )}
          <p className="text-muted mt-4 text-sm">
            Earlier work from bootcamps and courses stays on{' '}
            <a href={`${github}?tab=repositories`} className="prose-link">
              the repositories page
            </a>
            , unedited. It shows where I started.
          </p>
        </Section>

        <Section index="04" title="Contact" id="contact">
          <p className="max-w-prose text-base leading-relaxed sm:text-lg">
            Open to senior fullstack roles, remote or in Fortaleza. The quickest way is email:{' '}
            <a href={`mailto:${profile.email}`} className="prose-link">
              {profile.email}
            </a>{' '}
            <CopyEmail email={profile.email} />, or on{' '}
            <a href={profile.linkedin} className="prose-link" rel="me noopener">
              LinkedIn
            </a>
            .
          </p>
        </Section>
      </main>

      <footer className="border-line text-muted mt-24 flex flex-wrap justify-between gap-2 border-t pt-6 font-mono text-xs">
        <span>{profile.name}</span>
        <span>Static Next.js, built by GitHub Actions, served from GitHub Pages.</span>
      </footer>
    </div>
  )
}
