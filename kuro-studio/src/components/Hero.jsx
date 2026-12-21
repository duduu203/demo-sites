import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  const handleScrollToCatalog = () => {
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#262626] bg-[#0a0a0a]"
    >
      {/* Background Editorial Image with Brutalist Dark Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85"
          alt="KURO STUDIO dark streetwear editorial"
          className="h-full w-full object-cover object-center opacity-35 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-between px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-4 font-mono text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
          <span>COLLECTION 04 // AUTUMN-WINTER 26</span>
          <span className="hidden sm:inline">35.6762° N, 139.6503° E — TOKYO</span>
          <span className="text-[#f5f5f5]">[ LIMITED RELEASE ]</span>
        </div>

        {/* Main Brutalist Headline */}
        <div className="my-auto py-12 sm:py-16">
          <p className="mb-4 font-mono text-xs tracking-[0.25em] text-neutral-400 uppercase">
            ARCHITECTURAL UTILITY / MONOCHROME UNIFORM
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[0.92] font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-7xl lg:text-8xl">
            ENGINEERED
            <br />
            FOR THE
            <br />
            CONCRETE VOID.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Heavyweight Japanese jersey, weatherproof 3-layer shells, and
            precision-cut modular silhouettes crafted in strictly numbered runs.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleScrollToCatalog}
              className="group inline-flex cursor-pointer items-center gap-3 border border-[#f5f5f5] bg-[#f5f5f5] px-7 py-4 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
            >
              <span>SHOP COLLECTION</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </button>
            <div className="border border-[#262626] bg-[#0a0a0a]/80 px-5 py-4 font-mono text-[11px] tracking-[0.16em] text-neutral-400 uppercase">
              FREE EXPRESS DISPATCH OVER $250
            </div>
          </div>
        </div>

        {/* Bottom Architectural Spec Bar */}
        <div className="grid grid-cols-2 gap-px border border-[#262626] bg-[#262626] sm:grid-cols-4">
          <div className="bg-[#0a0a0a] px-4 py-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
              FABRIC WEIGHT
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wider text-[#f5f5f5] uppercase">
              UP TO 520 GSM
            </p>
          </div>
          <div className="bg-[#0a0a0a] px-4 py-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
              SILHOUETTE
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wider text-[#f5f5f5] uppercase">
              OVERSIZED / BOXY
            </p>
          </div>
          <div className="bg-[#0a0a0a] px-4 py-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
              PRODUCTION
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wider text-[#f5f5f5] uppercase">
              SMALL BATCH RUNS
            </p>
          </div>
          <div className="bg-[#0a0a0a] px-4 py-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
              SHIPPING
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wider text-[#f5f5f5] uppercase">
              WORLDWIDE EXPRESS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
