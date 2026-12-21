import { ArrowUpRight } from 'lucide-react';
import { ATELIER_STATS, NEIGHBORHOODS } from '../data/properties';

export default function NeighborhoodsAndStats({ onSelectNeighborhood }) {
  return (
    <>
      {/* Featured Neighborhoods Section */}
      <section
        id="neighborhoods"
        className="border-t border-[#DDD8CE] bg-[#EFECE4]/45 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DDD8CE]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E7E53] font-medium mb-3">
                Featured Enclaves
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1918] leading-[1.08]">
                Distinctive Neighborhoods
              </h2>
            </div>
            <p className="text-sm text-[#4E4A45] max-w-md leading-relaxed font-light">
              From coastal bluff estates to historic cast-iron lofts, explore
              the architectural enclaves that define our private representation.
            </p>
          </div>

          {/* 3 Tall Portrait Editorial Cards (aspect-[3/4]) */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {NEIGHBORHOODS.map((hood) => (
              <button
                key={hood.id}
                type="button"
                onClick={() => onSelectNeighborhood(hood.searchQuery)}
                className="group relative aspect-[3/4] min-h-[380px] w-full overflow-hidden rounded-sm border border-[#DDD8CE] bg-[#1A1918] text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9E7E53]"
              >
                <img
                  src={hood.image}
                  alt={`${hood.name} — ${hood.region}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Gradient Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/88 via-[#1A1918]/25 to-[#1A1918]/15 transition-opacity duration-500"
                  aria-hidden="true"
                />

                {/* Flex Overlay Prevents Overlap at All Widths */}
                <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between gap-6">
                  {/* Top Listing Count */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-[#F7F5F0]/90 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] text-[#1A1918] rounded-sm tabular-nums">
                      {hood.listingCount} Residences
                    </span>
                    <span className="w-8 h-8 flex items-center justify-center bg-[#F7F5F0]/15 backdrop-blur-sm border border-[#F7F5F0]/30 text-[#F7F5F0] rounded-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  </div>

                  {/* Bottom Caption with Subtle Hover Reveal */}
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#EFECE4]/80 mb-1.5">
                      {hood.region}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-[2.1rem] text-[#F7F5F0] leading-tight">
                      {hood.name}
                    </h3>
                    <p className="mt-3 text-xs sm:text-[13px] text-[#F7F5F0]/80 leading-relaxed font-light max-w-xs transition-all duration-500 md:opacity-85 md:group-hover:opacity-100">
                      {hood.tagline}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#F7F5F0]/25 flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#EFECE4]">
                      <span>Explore Enclave</span>
                      <span className="inline-block w-5 h-[1px] bg-[#9E7E53] transition-all duration-300 group-hover:w-8" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Journal / Philosophy & Atelier Stats Strip */}
      <section id="journal" className="border-t border-[#DDD8CE] scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-20 sm:py-28">
          {/* Asymmetric Editorial Statement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 sm:pb-20 border-b border-[#DDD8CE]">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E7E53] font-medium">
                The Haven Atelier
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#4A5550]">
                Editorial Advisory · Est. 2016
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#1A1918] leading-[1.16] font-normal">
                We represent residences the way a gallery represents sculpture—by
                honoring provenance, natural light, and the enduring quiet of
                great architecture.
              </h2>
              <p className="mt-6 text-sm sm:text-[15px] text-[#4E4A45] leading-[1.8] max-w-2xl font-light">
                Every property in the Haven Estates portfolio is vetted by our
                advisory partners for architectural integrity and timeless
                materiality. Whether acquiring an off-market Montecito villa or
                positioning a landmark Tribeca penthouse, our counsel is
                deliberate, unhurried, and deeply private.
              </p>
            </div>
          </div>

          {/* Horizontal Hairline-Divided Atelier Stats Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DDD8CE] border-b border-[#DDD8CE]">
            {ATELIER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="py-10 md:py-12 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <p className="font-serif text-5xl sm:text-6xl text-[#1A1918] tabular-nums leading-none">
                  {stat.value}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#9E7E53] font-medium">
                  {stat.label}
                </p>
                <p className="mt-2.5 text-xs sm:text-[13px] text-[#4E4A45] leading-relaxed max-w-xs font-light">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
