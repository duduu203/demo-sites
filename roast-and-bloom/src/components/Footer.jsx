import { Coffee } from 'lucide-react';
import { NAV_LINKS } from '../data/cafeData';

export default function Footer() {
  return (
    <footer className="border-t border-[#2C1A12]/10 bg-[#F9F6F0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#2C1A12] transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE8DC] text-[#B86B43]">
            <Coffee className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight">
            Roast &amp; Bloom
          </span>
        </a>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#5C473D] transition-colors hover:text-[#B86B43]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#5C473D]">
          &copy; 2026 Roast &amp; Bloom. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
