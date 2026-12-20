import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Menu, X, MapPin } from 'lucide-react';
import { NAV_LINKS } from '../data/cafeData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F9F6F0]/95 backdrop-blur-md border-b border-[#2C1A12]/10 shadow-[0_2px_20px_rgba(44,26,18,0.04)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8"
      >
        <a
          href="#top"
          className={`group inline-flex items-center gap-2.5 transition-colors ${
            scrolled || mobileOpen ? 'text-[#2C1A12]' : 'text-[#F9F6F0]'
          }`}
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              scrolled || mobileOpen
                ? 'border-[#B86B43]/30 bg-[#EFE8DC] text-[#B86B43]'
                : 'border-[#F9F6F0]/30 bg-[#F9F6F0]/10 text-[#F9F6F0]'
            }`}
          >
            <Coffee className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">
            Roast &amp; Bloom
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors ${
                scrolled
                  ? 'text-[#2C1A12]/80 hover:text-[#B86B43]'
                  : 'text-[#F9F6F0]/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
              scrolled
                ? 'bg-[#2C1A12] text-[#F9F6F0] hover:bg-[#B86B43]'
                : 'bg-[#F9F6F0] text-[#2C1A12] hover:bg-[#EFE8DC]'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            Find Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden ${
            scrolled || mobileOpen
              ? 'text-[#2C1A12] hover:bg-[#EFE8DC]'
              : 'text-[#F9F6F0] hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="border-t border-[#2C1A12]/10 bg-[#F9F6F0] px-6 pb-6 pt-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-[#2C1A12] transition-colors hover:bg-[#EFE8DC]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#visit"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#2C1A12] px-5 py-3 text-sm font-medium text-[#F9F6F0] transition-colors hover:bg-[#B86B43]"
              >
                <MapPin className="h-4 w-4" />
                Find Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
