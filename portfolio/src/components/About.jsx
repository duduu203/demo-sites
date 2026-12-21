import {
  Atom,
  Zap,
  Wind,
  FileCode2,
  Smartphone,
  GitBranch,
} from 'lucide-react'

const techStack = [
  { name: 'React', detail: 'Component UI & Hooks', icon: Atom },
  { name: 'Vite', detail: 'Fast Build Tooling', icon: Zap },
  { name: 'Tailwind CSS', detail: 'Utility-First Styling', icon: Wind },
  { name: 'JavaScript', detail: 'Modern ES6+ Logic', icon: FileCode2 },
  { name: 'Responsive Design', detail: 'Mobile-First Layouts', icon: Smartphone },
  { name: 'Git & Deployment', detail: 'GitHub & Netlify CI', icon: GitBranch },
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-zinc-800/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: About Text */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
              About &amp; Toolkit
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Clean code meets thoughtful design
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              I focus on the details users immediately feel—snappy page loads, intuitive
              navigation, balanced spacing, and interfaces that look just as sharp on a phone as
              they do on a desktop monitor.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Every project is structured cleanly so it&apos;s easy to maintain, extend, and deploy
              without bloat.
            </p>
          </div>

          {/* Right: Tech Stack Badges Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {techStack.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition-colors hover:border-zinc-700 hover:bg-zinc-900/70"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-xs text-zinc-400">{item.detail}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
