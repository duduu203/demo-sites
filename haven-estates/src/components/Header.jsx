import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Neighborhoods', href: '#neighborhoods' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ savedCount, onOpenSaved }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/92 backdrop-blur-md border-b border-[#DDD8CE]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Left: Minimalist Geometric Monogram + Wordmark */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Haven Estates Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 transition-transform duration-500 group-hover:scale-[1.03]"
            aria-hidden="true"
          >
            <rect
              x="1"
              y="1"
              width="26"
              height="26"
              stroke="#1A1918"
              strokeWidth="1.25"
            />
            <path
              d="M9 7V21M19 7V21"
              stroke="#1A1918"
              strokeWidth="1.25"
            />
            <path
              d="M9 14H19"
              stroke="#9E7E53"
              strokeWidth="1.5"
            />
          </svg>
          <span className="text-[11px] sm:text-[13px] font-medium tracking-[0.26em] uppercase text-[#1A1918] whitespace-nowrap">
            Haven Estates
          </span>
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav
          className="hidden md:flex items-center gap-9 lg:gap-11"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] text-[#4E4A45] hover:text-[#1A1918] transition-colors duration-300 py-2 relative after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-0 after:h-[1px] after:bg-[#9E7E53] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Saved Drawer Trigger & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSaved}
            className="relative inline-flex items-center gap-2.5 px-3 sm:px-4 py-2.5 border border-[#DDD8CE] hover:border-[#1A1918] bg-[#F7F5F0] hover:bg-[#EFECE4] rounded-sm transition-colors duration-300 cursor-pointer"
            aria-label={`Open saved residences (${savedCount} saved)`}
          >
            <Heart
              className={`w-4 h-4 transition-colors duration-300 ${
                savedCount > 0
                  ? 'fill-[#9E7E53] text-[#9E7E53]'
                  : 'text-[#1A1918]'
              }`}
              strokeWidth={1.6}
            />
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[#1A1918]">
              Saved
            </span>
            <span
              className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-medium tabular-nums rounded-sm transition-colors duration-300 ${
                savedCount > 0
                  ? 'bg-[#1A1918] text-[#F7F5F0]'
                  : 'bg-[#EFECE4] text-[#4E4A45]'
              }`}
            >
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#DDD8CE] rounded-sm text-[#1A1918] hover:border-[#1A1918] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-[#DDD8CE] bg-[#F7F5F0] px-4 py-5 animate-fade-in"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col divide-y divide-[#DDD8CE]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-xs uppercase tracking-[0.2em] text-[#1A1918] hover:text-[#9E7E53] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
