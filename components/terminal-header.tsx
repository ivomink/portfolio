import Image from 'next/image'
import { profile } from '@/lib/projects'

function WindowControls() {
  // KDE Breeze-style window controls: minimize, maximize, close
  return (
    <div className="ml-auto flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Minimize"
        tabIndex={-1}
        className="group flex size-5 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M2 7h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Maximize"
        tabIndex={-1}
        className="group flex size-5 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <rect x="2.2" y="2.2" width="5.6" height="5.6" rx="0.6" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        className="group flex size-5 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-destructive hover:text-primary-foreground"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M2.5 2.5l5 5M7.5 2.5l-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

export function TerminalHeader() {
  const { readme } = profile

  return (
    <header className="border border-border bg-card">
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-3 py-2">
        <span className="text-xs text-muted-foreground">
          {profile.handle}@portfolio: ~
        </span>
        <WindowControls />
      </div>

      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
        <div className="relative shrink-0">
          <Image
            src={profile.avatar || '/placeholder.svg'}
            alt={`${profile.name}'s avatar`}
            width={96}
            height={96}
            className="size-20 border border-border object-cover sm:size-24"
            priority
          />
        </div>

        <div className="min-w-0 space-y-2">
          <p className="text-xs text-muted-foreground">
            <span className="text-primary">$</span> whoami
          </p>
          <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {profile.name}{' '}
            <span className="text-muted-foreground">@{profile.handle}</span>
          </h1>
          <p className="text-pretty text-sm text-accent">{'> '}{profile.bio}</p>

          <ul className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs text-muted-foreground">
            <li>
              <span className="text-primary">loc:</span> {profile.location}
            </li>
            <li>
              <span className="text-primary">org:</span> {profile.company}
            </li>
            <li>
              <span className="text-primary">repos:</span> {profile.repos}
            </li>
            <li>
              <span className="text-primary">followers:</span> {profile.followers}
            </li>
          </ul>

          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
            >
              ./github
            </a>
            <a
              href="#projects"
              className="inline-flex items-center border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              ls ./projects
            </a>
          </div>
        </div>
      </div>

      {/* README from ivomink/ivomink */}
      <div className="border-t border-border p-6 sm:p-8">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="text-primary">$</span>
          <span>cat {profile.readmeRepo}/README.md</span>
        </div>

        <div className="space-y-4 border-l-2 border-border pl-4">
          <h2 className="text-balance text-base font-bold text-foreground"># {readme.heading}</h2>

          {readme.intro.map((line) => (
            <p key={line} className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {line}
            </p>
          ))}

          <ul className="grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
            {readme.links.map((link) => (
              <li key={link.label} className="flex items-baseline gap-2">
                <span className="w-16 shrink-0 text-muted-foreground">{link.label}:</span>
                {link.href ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                  >
                    {link.value}
                  </a>
                ) : (
                  <span className="truncate text-foreground">{link.value}</span>
                )}
              </li>
            ))}
          </ul>

          <div>
            <p className="mb-1.5 text-xs uppercase tracking-widest text-muted-foreground">
              ~/ setup
            </p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {readme.setup.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary">-</span>
                  <span className="text-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={profile.readmeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
          >
            view full README on github
          </a>
        </div>
      </div>
    </header>
  )
}
