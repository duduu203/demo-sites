import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';

export default function Navbar({
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#262626] bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-3 text-[#f5f5f5] transition-opacity hover:opacity-80"
        >
          <span className="inline-block h-3 w-3 bg-[#f5f5f5]" />
          <span className="font-display text-lg font-bold tracking-[0.22em] uppercase sm:text-xl">
            KURO STUDIO
          </span>
        </a>

        {/* Desktop Category Navigation */}
        <nav
          aria-label="Primary categories"
          className="hidden items-center gap-8 md:flex"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className={`cursor-pointer text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#f5f5f5] underline decoration-[#f5f5f5] decoration-2 underline-offset-8'
                    : 'text-neutral-400 hover:text-[#f5f5f5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Cart + Mobile Menu */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="group relative flex cursor-pointer items-center gap-2.5 border border-[#262626] bg-[#0a0a0a] px-3.5 py-2 text-xs font-semibold tracking-[0.16em] text-[#f5f5f5] uppercase transition-colors hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">BAG</span>
            <span className="flex h-5 min-w-5 items-center justify-center bg-[#f5f5f5] px-1 font-mono text-[11px] font-bold text-[#0a0a0a] transition-colors group-hover:bg-[#0a0a0a] group-hover:text-[#f5f5f5]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#262626] text-[#f5f5f5] transition-colors hover:border-[#f5f5f5] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile categories"
          className="border-t border-[#262626] bg-[#0a0a0a] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#262626] border border-[#262626]">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`flex cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? 'bg-[#f5f5f5] text-[#0a0a0a]'
                      : 'text-neutral-300 hover:bg-[#141414] hover:text-[#f5f5f5]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[10px]">
                    {isActive ? 'ACTIVE' : 'VIEW'}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
