import { ExternalLink, Clock, Layers } from 'lucide-react'
import { GitHubIcon } from './Icons'
import { projects } from '../data/projects'

function ProjectPreview({ project }) {
  if (project.previewStyle === 'cafe') {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-stone-900 via-amber-950/50 to-zinc-950 p-5">
        {/* Decorative warm glow */}
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-amber-500/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />
        {/* Browser chrome */}
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-amber-200/15 bg-stone-950/80 p-4 shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-stone-800/80 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-stone-700" />
              <span className="h-2 w-2 rounded-full bg-stone-700" />
              <span className="h-2 w-2 rounded-full bg-stone-700" />
            </div>
            <span className="font-mono text-[10px] tracking-wider text-amber-200/70">
              roast-and-bloom-one.vercel.app
            </span>
          </div>
          <div className="my-auto py-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400/80">
              Artisanal Roastery
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-stone-100">
              Roast &amp; Bloom
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                Single Origin
              </span>
              <span className="rounded bg-stone-800 px-2 py-0.5 text-[10px] font-medium text-stone-300">
                Seasonal Menu
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.previewStyle === 'streetwear') {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950/50 p-5">
        {/* Decorative indigo glow */}
        <div className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-indigo-500/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
        {/* Brutalist store preview */}
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-zinc-700/70 bg-zinc-950/90 p-4 shadow-xl transition-transform duration-300 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="font-mono text-[11px] font-bold tracking-widest text-white">
              KURO STUDIO
            </span>
            <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-zinc-950">
              BAG (02)
            </span>
          </div>
          <div className="my-auto grid grid-cols-3 gap-2 py-2">
            <div className="rounded border border-zinc-800 bg-zinc-900/90 p-2">
              <div className="h-8 rounded bg-gradient-to-tr from-zinc-800 to-zinc-700" />
              <p className="mt-1.5 font-mono text-[9px] text-zinc-400">HOODIE 01</p>
            </div>
            <div className="rounded border border-indigo-500/40 bg-zinc-900/90 p-2">
              <div className="h-8 rounded bg-gradient-to-tr from-indigo-950 to-zinc-800" />
              <p className="mt-1.5 font-mono text-[9px] text-indigo-300">CARGO 04</p>
            </div>
            <div className="rounded border border-zinc-800 bg-zinc-900/90 p-2">
              <div className="h-8 rounded bg-gradient-to-tr from-zinc-800 to-zinc-700" />
              <p className="mt-1.5 font-mono text-[9px] text-zinc-400">SHELL JKT</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.previewStyle === 'dashboard') {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-zinc-950 via-emerald-950/40 to-zinc-950 p-5">
        {/* Decorative emerald glow */}
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-emerald-500/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />
        {/* Fintech dashboard preview */}
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-emerald-400/15 bg-zinc-950/90 p-4 shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-white">
                FinFlow
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-wider text-emerald-300/70">
              finflow-eight-nu.vercel.app
            </span>
          </div>
          <div className="my-auto flex items-end justify-between gap-4 py-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Net Cash Flow
              </p>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-white">$48,290</p>
              <span className="mt-1 inline-block rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                +18.4% MoM
              </span>
            </div>
            {/* Mini bar chart */}
            <div className="flex h-14 items-end gap-1.5">
              <span className="h-5 w-2.5 rounded-t bg-zinc-800" />
              <span className="h-8 w-2.5 rounded-t bg-zinc-700" />
              <span className="h-6 w-2.5 rounded-t bg-emerald-500/40" />
              <span className="h-10 w-2.5 rounded-t bg-emerald-500/60" />
              <span className="h-9 w-2.5 rounded-t bg-indigo-500/60" />
              <span className="h-14 w-2.5 rounded-t bg-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.previewStyle === 'realestate') {
    return (
      <div className="relative h-52 w-full overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-stone-950 via-amber-950/35 to-zinc-950 p-5">
        {/* Decorative warm champagne glow */}
        <div className="absolute -bottom-8 -right-8 h-36 w-36 rounded-full bg-amber-300/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />
        {/* Editorial real estate preview */}
        <div className="relative flex h-full flex-col justify-between rounded-xl border border-stone-700/60 bg-stone-950/90 p-4 shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-stone-800/80 pb-2.5">
            <span className="font-serif text-xs uppercase tracking-[0.2em] text-stone-100">
              Haven Estates
            </span>
            <span className="font-mono text-[10px] tracking-wider text-amber-200/70">
              haven-estates-three.vercel.app
            </span>
          </div>
          <div className="my-auto flex items-end justify-between gap-4 py-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300/80">
                Private Collection
              </p>
              <p className="mt-0.5 text-lg font-semibold tracking-tight text-stone-100">
                Villa Aurelia
              </p>
              <div className="mt-2 flex gap-2">
                <span className="rounded bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-200">
                  $6.4M
                </span>
                <span className="rounded bg-stone-800 px-2 py-0.5 text-[10px] font-medium text-stone-300">
                  Private Viewing
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <div className="h-12 w-20 rounded-md border border-stone-700/70 bg-gradient-to-tr from-stone-900 via-stone-800 to-amber-900/40 p-1.5">
                <div className="h-full w-full rounded-sm border border-amber-200/15 bg-stone-950/40" />
              </div>
              <span className="font-mono text-[9px] text-stone-400">6 BD &middot; 8 BA</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-dashed border-zinc-800/80 bg-zinc-950/40 p-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 text-zinc-500">
          <Layers className="h-5 w-5" />
        </div>
        <span className="font-mono text-xs text-zinc-500">Preview coming soon</span>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-zinc-800/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
            Selected Work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Interactive live demos built with React and Tailwind CSS—focused on clean UI,
            responsive layouts, and real-world conversion flows.
          </p>
        </div>

        {/* 4-Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project) => {
            const isLive = project.status === 'live'

            return (
              <article
                key={project.id}
                className={
                  isLive
                    ? 'group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/70 hover:shadow-2xl hover:shadow-indigo-500/5'
                    : 'flex flex-col overflow-hidden rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 opacity-85 transition-opacity hover:opacity-100'
                }
              >
                <ProjectPreview project={project} />

                <div className="flex flex-1 flex-col p-6">
                  {/* Category & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-indigo-400">{project.category}</span>
                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-800/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-400">
                        <Clock className="h-3 w-3" />
                        {project.statusLabel}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3
                    className={
                      isLive
                        ? 'mt-3 text-xl font-bold tracking-tight text-white'
                        : 'mt-3 text-xl font-bold tracking-tight text-zinc-300'
                    }
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-5">
                    {isLive ? (
                      <>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-indigo-500 active:scale-[0.98]"
                        >
                          Live Demo
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800 hover:text-white active:scale-[0.98]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          Source Code
                        </a>
                      </>
                    ) : (
                      <div className="flex w-full items-center justify-between text-xs text-zinc-500">
                        <span className="font-mono">Case study &amp; live demo coming soon</span>
                        <a
                          href="#contact"
                          className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
                        >
                          Request similar &rarr;
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
