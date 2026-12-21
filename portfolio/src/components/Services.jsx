import { Layout, ShoppingBag, Code2, Check } from 'lucide-react'

const services = [
  {
    icon: Layout,
    title: 'Landing Pages & Business Sites',
    description:
      'High-converting marketing sites and brand websites engineered for fast load times, crisp typography, and clear calls to action.',
    features: [
      'Conversion-focused layout & hierarchy',
      'Mobile-first responsive design',
      'SEO-ready semantic markup',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'E-Commerce Frontends',
    description:
      'Modern, tactile storefronts with smooth filtering, interactive product views, dynamic sizing, and friction-free cart experiences.',
    features: [
      'Product grids, modals & variant pickers',
      'Slide-over cart & checkout UX',
      'Fast, app-like browsing performance',
    ],
  },
  {
    icon: Code2,
    title: 'Custom React Web Apps',
    description:
      'Modular, maintainable React interfaces tailored to your workflow—from interactive dashboards to custom booking and client portals.',
    features: [
      'Component-driven React architecture',
      'Clean state & API integration',
      'Scalable Tailwind CSS design systems',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-zinc-800/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
            What I Do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Services built for speed &amp; conversion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Whether you need a sharp landing page, a full storefront UI, or a bespoke React
            application, every build is crafted for clarity and performance.
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-indigo-500/40 hover:bg-zinc-900/70"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400 transition-colors group-hover:border-indigo-400/40 group-hover:bg-indigo-500/20">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-zinc-800/80 pt-5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
