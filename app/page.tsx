import { TerminalHeader } from '@/components/terminal-header'
import { ProjectCard } from '@/components/project-card'
import { Neofetch } from '@/components/neofetch'
import { projects, profile } from '@/lib/projects'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background px-4 py-10 sm:px-6 sm:py-16">
      <div
        className="scanlines pointer-events-none fixed inset-0 z-50 opacity-40"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-3xl">
        <TerminalHeader />

        <section id="projects" className="mt-12 scroll-mt-8">
          <div className="mb-5 flex items-baseline gap-3">
            <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
              <span className="text-primary">$</span> ls ~/projects
            </h2>
            <span className="text-xs text-muted-foreground">
              {projects.length} entries
            </span>
            <span className="cursor-blink" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.repo} project={project} />
            ))}
          </div>
        </section>

        <Neofetch />

        <footer className="mt-12 border-t border-border pt-5 text-xs text-muted-foreground">
          <p>
            <span className="text-primary">$</span> echo &quot;built by {profile.name}&quot; —{' '}
            <a
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              github.com/{profile.handle}
            </a>
          </p>
        </footer>
      </div>
    </main>
  )
}
