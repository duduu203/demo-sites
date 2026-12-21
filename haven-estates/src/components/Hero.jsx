import { ArrowRight, Search } from 'lucide-react';
import { HERO_IMAGE, PRICE_RANGES, PROPERTY_TYPES } from '../data/properties';

export default function Hero({
  searchQuery,
  onSearchChange,
  propertyType,
  onTypeChange,
  maxPrice,
  onMaxPriceChange,
  onExplore,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onExplore();
  };

  return (
    <section className="relative w-full min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#1A1918]">
      {/* Full-bleed Architectural Photograph */}
      <img
        src={HERO_IMAGE}
        alt="Minimalist luxury concrete and glass architectural residence at dusk"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Editorial Dark Gradient Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#1A1918]/65 via-[#1A1918]/35 to-[#1A1918]/85"
        aria-hidden="true"
      />

      {/* Top Subtle Editorial Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12">
        <div className="flex items-center justify-between border-b border-[#F7F5F0]/20 pb-4">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#F7F5F0]/85 flex items-center gap-3">
            <span className="inline-block w-6 h-[1px] bg-[#9E7E53]" />
            Private Architectural Portfolio
          </p>
          <p className="hidden sm:block text-[11px] uppercase tracking-[0.22em] text-[#F7F5F0]/70">
            Montecito · New York · Beverly Hills · Aspen
          </p>
        </div>
      </div>

      {/* Center / Lower Editorial Headline + Floating Hairline Search Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-16 pb-10 sm:pb-14 lg:pb-16">
        <div className="max-w-3xl mb-10 sm:mb-14 animate-fade-up">
          <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.85rem] leading-[1.03] tracking-[-0.015em] text-[#F7F5F0] font-normal">
            Architecture Worth{' '}
            <span className="italic font-light text-[#EFECE4]">Living In.</span>
          </h1>
          <p className="mt-5 sm:mt-6 text-sm sm:text-base text-[#F7F5F0]/82 max-w-xl leading-relaxed font-light">
            A curated gallery of museum-caliber villas, skyline penthouses, and
            quiet modernist sanctuaries represented with discretion.
          </p>
        </div>

        {/* Bottom-Aligned Minimalist Hairline Search Strip */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#F7F5F0]/96 backdrop-blur-md border border-[#DDD8CE] rounded-sm shadow-2xl shadow-[#1A1918]/25"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#DDD8CE]">
            {/* Keyword / City */}
            <div className="md:col-span-5 px-4 sm:px-6 py-4 flex flex-col justify-center">
              <label
                htmlFor="hero-search"
                className="text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1.5 font-medium"
              >
                Location or Keyword
              </label>
              <div className="flex items-center gap-2.5">
                <Search
                  className="w-4 h-4 text-[#9E7E53] shrink-0"
                  strokeWidth={1.6}
                />
                <input
                  id="hero-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="City, enclave, or residence name..."
                  className="w-full bg-transparent text-sm text-[#1A1918] placeholder:text-[#4E4A45]/60 focus:outline-none"
                />
              </div>
            </div>

            {/* Property Type */}
            <div className="md:col-span-3 px-4 sm:px-6 py-4 flex flex-col justify-center">
              <label
                htmlFor="hero-type"
                className="text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1.5 font-medium"
              >
                Property Type
              </label>
              <select
                id="hero-type"
                value={propertyType}
                onChange={(e) => onTypeChange(e.target.value)}
                className="w-full bg-transparent text-sm text-[#1A1918] focus:outline-none cursor-pointer"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#F7F5F0]">
                    {type === 'All' ? 'All Residences' : type}
                  </option>
                ))}
              </select>
            </div>

            {/* Max Price */}
            <div className="md:col-span-2 px-4 sm:px-6 py-4 flex flex-col justify-center">
              <label
                htmlFor="hero-price"
                className="text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1.5 font-medium"
              >
                Max Price
              </label>
              <select
                id="hero-price"
                value={maxPrice}
                onChange={(e) => onMaxPriceChange(e.target.value)}
                className="w-full bg-transparent text-sm text-[#1A1918] focus:outline-none cursor-pointer tabular-nums"
              >
                {PRICE_RANGES.map((range) => (
                  <option
                    key={range.value}
                    value={range.value}
                    className="bg-[#F7F5F0]"
                  >
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Explore CTA */}
            <div className="md:col-span-2 p-3 flex items-stretch">
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 bg-[#1A1918] hover:bg-[#4A5550] text-[#F7F5F0] text-xs uppercase tracking-[0.2em] font-medium rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
