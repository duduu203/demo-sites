import { useState } from 'react'
import { Mail, ExternalLink, Send, CheckCircle2, RotateCcw } from 'lucide-react'

const initialForm = {
  name: '',
  email: '',
  projectType: 'Landing Page / Business Site',
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData(initialForm)
    setSubmitted(false)
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Direct CTA Info */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
                  Get in Touch
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s build your next website.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Have a project in mind, need a landing page that converts, or want to upgrade
                  your storefront? Send a quick message and I&apos;ll reply within 24 hours.
                </p>

                {/* Direct Contact Buttons */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href="mailto:contact.dudu.web@gmail.com?subject=Freelance%20Web%20Development%20Inquiry"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-indigo-500/50 hover:bg-zinc-900 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-indigo-400" />
                    contact.dudu.web@gmail.com
                  </a>
                  <a
                    href="https://www.fiverr.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-emerald-500/50 hover:bg-zinc-900 hover:text-white"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Hire me on Fiverr
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-zinc-800/80 pt-6">
                <p className="font-mono text-xs text-zinc-500">
                  Typical response time: &lt; 24 hours · Remote worldwide
                </p>
              </div>
            </div>

            {/* Right: Mock Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-zinc-800 bg-[#09090b] p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">Message received!</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
                      Thanks, <span className="font-medium text-zinc-200">{formData.name}</span>.
                      Your inquiry about{' '}
                      <span className="font-mono text-xs text-indigo-300">
                        {formData.projectType}
                      </span>{' '}
                      has been logged. I&apos;ll get back to you at{' '}
                      <span className="text-zinc-200">{formData.email}</span> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Alex Morgan"
                          className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Project Type
                      </label>
                      <select
                        id="contact-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="Landing Page / Business Site">
                          Landing Page / Business Site
                        </option>
                        <option value="E-Commerce Frontend">E-Commerce Frontend</option>
                        <option value="Custom React Web App">Custom React Web App</option>
                        <option value="Other / Consultation">Other / Consultation</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your goals, timeline, and any reference sites you like..."
                        className="mt-2 w-full resize-none rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-500 active:scale-[0.99]"
                    >
                      Send Message
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
