import Image from 'next/image'

import { profile } from '@/data/projects'
import { projectContext } from '@/lib/agent-context'
import type { ProjectView } from '@/lib/github'
import { formatMonth } from '@/lib/github'

import { BriefButton } from './brief-button'
import { ProjectShot } from './project-shot'

export function ProjectCard({ project }: { project: ProjectView }) {
  const status = project.wip ? 'in progress' : project.private ? 'private, ask me for access' : null
  const meta = project.meta

  return (
    <article className="border-line relative grid gap-6 border-b py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-x-12 md:py-14">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex items-center gap-3">
          {project.logo && (
            <Image
              src={project.logo}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-[9px]"
            />
          )}
          <h3 className="display text-2xl sm:text-3xl">
            {project.href ? (
              <a href={project.href} className="card-title-link hover:text-accent">
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </h3>
        </div>

        <dl className="text-muted flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
          {status && (
            <div>
              <dt className="sr-only">Status</dt>
              <dd className="text-accent">{status}</dd>
            </div>
          )}
          {meta?.language && (
            <div>
              <dt className="sr-only">Language</dt>
              <dd>{meta.language}</dd>
            </div>
          )}
          {meta && meta.stars > 0 && (
            <div>
              <dt className="sr-only">Stars</dt>
              <dd>{meta.stars} ★</dd>
            </div>
          )}
          {meta && (
            <div>
              <dt className="sr-only">Last push</dt>
              <dd>{formatMonth(meta.pushedAt)}</dd>
            </div>
          )}
        </dl>

        <p className="text-[15px] leading-relaxed sm:text-base">{project.description}</p>
        <p className="display-italic text-muted text-[17px] leading-snug sm:text-lg">
          {project.interesting}
        </p>

        <ul
          className="text-muted flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs"
          aria-label="Stack"
        >
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <ul className="relative z-20 flex flex-wrap items-center gap-x-5 gap-y-3 pt-2 text-sm">
          {project.href && (
            <li>
              <a href={project.href} className="prose-link">
                Repository
              </a>
            </li>
          )}
          {project.live && (
            <li>
              <a href={project.live} className="prose-link">
                Live
              </a>
            </li>
          )}
          <li>
            <BriefButton text={projectContext(project, profile)} filename={`${project.repo}.md`} />
          </li>
        </ul>
      </div>

      <div className="min-w-0 self-start md:pt-1">
        {project.image && <ProjectShot image={project.image} imageDark={project.imageDark} />}
      </div>
    </article>
  )
}
