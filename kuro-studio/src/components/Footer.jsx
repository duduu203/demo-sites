import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Package, Ruler, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';

const CURRENT_YEAR = new Date().getFullYear();

const SIZE_GUIDE_ROWS = [
  {
    size: 'S',
    chest: '112 cm / 44.1"',
    length: '68 cm / 26.8"',
    shoulder: '54 cm / 21.3"',
  },
  {
    size: 'M',
    chest: '118 cm / 46.5"',
    length: '71 cm / 28.0"',
    shoulder: '56 cm / 22.0"',
  },
  {
    size: 'L',
    chest: '124 cm / 48.8"',
    length: '74 cm / 29.1"',
    shoulder: '58 cm / 22.8"',
  },
  {
    size: 'XL',
    chest: '130 cm / 51.2"',
    length: '77 cm / 30.3"',
    shoulder: '60 cm / 23.6"',
  },
];

export default function Footer({ onSelectCategory }) {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveModal(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('overflow-hidden');

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('overflow-hidden');
    };
  }, [activeModal]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  const handleCategoryLink = (category) => {
    onSelectCategory(category);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#262626] bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="inline-block h-3 w-3 bg-[#f5f5f5]" />
              <span className="font-display text-lg font-bold tracking-[0.22em] text-[#f5f5f5] uppercase">
                KURO STUDIO
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
              Independent brutalist streetwear label focused on architectural
              outerwear, heavyweight jersey, and technical everyday objects.
            </p>

            {/* Newsletter Form */}
            <div className="mt-8 max-w-md">
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#f5f5f5] uppercase">
                ARCHIVE DISPATCH // NEWSLETTER
              </p>
              <form
                onSubmit={handleSubmit}
                className="mt-3 flex flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL FOR DROP ACCESS"
                  className="flex-1 border border-[#262626] bg-[#111111] px-4 py-3 font-mono text-xs text-[#f5f5f5] placeholder:text-neutral-600 focus:border-[#f5f5f5] focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer border border-[#f5f5f5] bg-[#f5f5f5] px-6 py-3 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
                >
                  SUBSCRIBE
                </button>
              </form>

              {submittedEmail && (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 border border-[#262626] bg-[#111111] px-3 py-2 font-mono text-[11px] text-[#f5f5f5]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
                  <span>
                    REGISTERED {submittedEmail.toUpperCase()} FOR DROP 05 ALERTS.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Collection Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
              COLLECTIONS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryLink(category)}
                    className="cursor-pointer text-xs font-semibold tracking-[0.16em] text-neutral-300 uppercase transition-colors hover:text-[#f5f5f5]"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
              STUDIO
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-neutral-300 uppercase transition-colors hover:text-[#f5f5f5]"
                >
                  LOOKBOOK AW26
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('shipping')}
                  className="cursor-pointer text-xs font-semibold tracking-[0.16em] text-neutral-300 uppercase transition-colors hover:text-[#f5f5f5]"
                >
                  SHIPPING & RETURNS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('sizing')}
                  className="cursor-pointer text-xs font-semibold tracking-[0.16em] text-neutral-300 uppercase transition-colors hover:text-[#f5f5f5]"
                >
                  SIZE ARCHITECTURE
                </button>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-neutral-300 uppercase transition-colors hover:text-[#f5f5f5]"
                >
                  <span>INSTAGRAM</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#262626] pt-6 font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} KURO STUDIO. ALL RIGHTS RESERVED.</p>
          <p>TOKYO // BERLIN // NEW YORK</p>
        </div>
      </div>

      {/* Shipping & Returns Modal */}
      {activeModal === 'shipping' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shipping-modal-title"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#262626] bg-[#0a0a0a] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close shipping and returns modal"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#262626] bg-[#0a0a0a] text-[#f5f5f5] transition-colors hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              <Package className="h-4 w-4 text-[#f5f5f5]" strokeWidth={1.75} />
              <span>CLIENT SERVICES // LOGISTICS</span>
            </div>

            <h2
              id="shipping-modal-title"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-3xl"
            >
              SHIPPING & RETURNS
            </h2>

            <div className="mt-6 space-y-4 border-t border-[#262626] pt-6">
              <div className="border border-[#262626] bg-[#111111] p-4">
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#f5f5f5] uppercase">
                  01 / EXPRESS DISPATCH
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Complimentary worldwide express shipping on all orders over
                  $250. Orders placed before 14:00 JST are dispatched within 24
                  hours with full courier tracking.
                </p>
              </div>

              <div className="border border-[#262626] bg-[#111111] p-4">
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#f5f5f5] uppercase">
                  02 / STANDARD DELIVERY
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Standard tracked delivery arrives within 2–5 business days
                  across North America, Europe, and Asia-Pacific. Duties and
                  taxes are calculated at checkout.
                </p>
              </div>

              <div className="border border-[#262626] bg-[#111111] p-4">
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#f5f5f5] uppercase">
                  03 / 14-DAY RETURNS
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Unworn garments and accessories may be returned or exchanged
                  within 14 days of delivery. Items must include all original
                  woven tags, garment bags, and archive packaging.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#262626] pt-5">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="cursor-pointer border border-[#f5f5f5] bg-[#f5f5f5] px-6 py-3 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Size Architecture Modal */}
      {activeModal === 'sizing' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sizing-modal-title"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#262626] bg-[#0a0a0a] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close size architecture modal"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#262626] bg-[#0a0a0a] text-[#f5f5f5] transition-colors hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              <Ruler className="h-4 w-4 text-[#f5f5f5]" strokeWidth={1.75} />
              <span>GARMENT SPECIFICATIONS // AW26</span>
            </div>

            <h2
              id="sizing-modal-title"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-3xl"
            >
              SIZE ARCHITECTURE
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Applies to Hoodies, Tees, and Outerwear. Silhouettes are cut with
              a structured boxy drape and dropped shoulder — take your standard
              size for the intended oversized fit.
            </p>

            {/* Responsive Size Guide Table */}
            <div className="mt-6 overflow-x-auto border border-[#262626]">
              <table className="w-full border-collapse text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-[#262626] bg-[#141414] text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
                    <th className="px-4 py-3 font-bold">SIZE</th>
                    <th className="px-4 py-3 font-bold">CHEST</th>
                    <th className="px-4 py-3 font-bold">LENGTH</th>
                    <th className="px-4 py-3 font-bold">SHOULDER</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262626] bg-[#0a0a0a]">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr
                      key={row.size}
                      className="transition-colors hover:bg-[#111111]"
                    >
                      <td className="px-4 py-3.5 font-bold text-[#f5f5f5]">
                        {row.size}
                      </td>
                      <td className="px-4 py-3.5 text-neutral-300">
                        {row.chest}
                      </td>
                      <td className="px-4 py-3.5 text-neutral-300">
                        {row.length}
                      </td>
                      <td className="px-4 py-3.5 text-neutral-300">
                        {row.shoulder}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Accessories Note */}
            <div className="mt-5 border border-[#262626] bg-[#111111] px-4 py-3.5">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#f5f5f5] uppercase">
                ACCESSORIES — ONE SIZE / ADJUSTABLE
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                All KURO STUDIO headwear and technical carry pieces are
                engineered in a universal ONE SIZE architecture with adjustable
                hardware clasps and modular webbing straps.
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#262626] pt-5">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="cursor-pointer border border-[#f5f5f5] bg-[#f5f5f5] px-6 py-3 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
