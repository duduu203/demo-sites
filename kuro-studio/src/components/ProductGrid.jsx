import { Plus } from 'lucide-react';
import { CATEGORIES } from '../data/products';

export default function ProductGrid({
  products,
  activeCategory,
  onSelectCategory,
  onSelectProduct,
}) {
  return (
    <section id="catalog" className="scroll-mt-16 bg-[#0a0a0a] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col gap-6 border-b border-[#262626] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-neutral-500 uppercase">
              INDEX // AW26 ARCHIVE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-5xl">
              COLLECTION CATALOG
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`cursor-pointer border px-4 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? 'border-[#f5f5f5] bg-[#f5f5f5] text-[#0a0a0a]'
                      : 'border-[#262626] bg-[#0a0a0a] text-neutral-400 hover:border-neutral-500 hover:text-[#f5f5f5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count Bar */}
        <div className="flex items-center justify-between py-4 font-mono text-[11px] tracking-[0.18em] text-neutral-500 uppercase">
          <span>
            SHOWING {products.length}{' '}
            {products.length === 1 ? 'GARMENT' : 'GARMENTS'}
          </span>
          <span>CATEGORY: {activeCategory}</span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-px border border-[#262626] bg-[#262626] sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const isOneSize =
              product.sizes?.length === 1 && product.sizes[0] === 'ONE SIZE';
            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProduct(product);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${product.name}, $${product.price}`}
                className="group flex cursor-pointer flex-col bg-[#0a0a0a] transition-colors hover:bg-[#111111] focus:outline-2 focus:outline-offset-[-2px] focus:outline-[#f5f5f5]"
              >
                {/* Product Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-[#262626] bg-[#141414]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center grayscale-[30%] contrast-110 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    {product.badge && (
                      <span className="border border-[#f5f5f5] bg-[#0a0a0a]/90 px-2 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#f5f5f5] uppercase">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Quick Inspect Overlay */}
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between border-t border-[#262626] bg-[#0a0a0a]/95 px-4 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#f5f5f5] uppercase transition-transform duration-300 group-hover:translate-y-0">
                    <span>{isOneSize ? 'VIEW DETAILS' : 'SELECT SIZE'}</span>
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
                      <span>{product.sku}</span>
                      <span>{product.category}</span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-base">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-500 uppercase">
                      {product.colorway}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#262626] pt-3">
                    <span className="font-mono text-sm font-bold text-[#f5f5f5]">
                      ${product.price}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase transition-colors group-hover:text-[#f5f5f5]">
                      INSPECT →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
