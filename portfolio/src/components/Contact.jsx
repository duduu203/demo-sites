import { useState } from 'react'
import { Mail, ExternalLink, Copy, Check } from 'lucide-react'

const CONTACT_EMAIL = 'contact.dudu.web@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40 px-6 py-12 text-center sm:px-10 sm:py-16 lg:px-16">
          {/* Subtle top glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
              Get in Touch
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build your next website.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Have a project in mind, need a landing page that converts, or want to upgrade your
              storefront? Reach out directly and I&apos;ll reply within 24 hours.
            </p>

            {/* Direct Contact Actions */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 p-1.5 transition-all hover:border-indigo-500/50">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Freelance%20Web%20Development%20Inquiry`}
                  className="inline-flex min-w-0 flex-1 items-center justify-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                  title={copied ? 'Copied!' : 'Copy email'}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-zinc-800/80 bg-zinc-900/70 p-2.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href="https://www.fiverr.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-sm font-medium text-zinc-200 transition-all hover:border-emerald-500/50 hover:bg-zinc-900 hover:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Hire me on Fiverr
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            </div>

            <div className="mt-10 border-t border-zinc-800/80 pt-6">
              <p className="font-mono text-xs text-zinc-500">
                Typical response time: &lt; 24 hours · Remote worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
