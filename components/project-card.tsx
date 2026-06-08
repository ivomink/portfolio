import type { Project } from '@/lib/projects'

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-muted-foreground">
      <span className="text-primary">{label}</span>
      {value}
    </span>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col border border-border bg-card p-5 transition-colors hover:border-primary"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="truncate text-base font-bold text-foreground group-hover:text-primary">
          {project.name}
        </h3>
        {project.fork ? (
          <span className="shrink-0 border border-accent/50 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-accent">
            fork
          </span>
        ) : null}
      </div>

      <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.languages.map((lang) => (
          <span
            key={lang}
            className="border border-border px-1.5 py-0.5 text-[11px] text-foreground"
          >
            {lang}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
        <div className="flex gap-4">
          <Stat label="★" value={project.stars} />
          <Stat label="⑂" value={project.forks} />
        </div>
        <span className="text-muted-foreground">{project.updated}</span>
      </div>
    </a>
  )
}
