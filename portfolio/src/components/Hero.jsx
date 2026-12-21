import { ArrowRight, Mail, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/60">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Status Badge */}
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance projects
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
            I build fast, modern websites that{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
              convert.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg sm:leading-relaxed">
            I&apos;m <span className="font-medium text-zinc-200">DUDU</span>, a freelance web
            developer specializing in <span className="font-mono text-sm text-indigo-300">React</span>,{' '}
            <span className="font-mono text-sm text-indigo-300">Tailwind CSS</span>, and
            pixel-sharp responsive web design. I turn ideas into clean, high-performing digital
            products built for speed and results.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
            >
              View Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-200 transition-all hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-white active:scale-[0.98]"
            >
              <Mail className="h-4 w-4 text-zinc-400" />
              Get in Touch
            </a>
          </div>

          {/* Subtle Highlights Strip */}
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-zinc-800/70 pt-8 text-xs text-zinc-400 sm:text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Mobile-first responsive builds</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              <span>Clean, maintainable React code</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              <span>Fast turnaround &amp; clear communication</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
