import { GitHubIcon } from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090b]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-zinc-500">
          &copy; {CURRENT_YEAR} <span className="font-medium text-zinc-300">DUDU</span>{' '}
          (duduu203). Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="#projects"
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-300"
          >
            Projects
          </a>
          <a
            href="#services"
            className="text-xs text-zinc-500 transition-colors hover:text-zinc-300"
          >
            Services
          </a>
          <a
            href="https://github.com/duduu203"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
            aria-label="GitHub profile"
          >
            <GitHubIcon className="h-4 w-4" />
            github.com/duduu203
          </a>
        </div>
      </div>
    </footer>
  )
}
