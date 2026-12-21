import { useEffect, useState } from 'react';
import { Check, ShieldCheck, ShoppingBag, X } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const availableSizes = product?.sizes ?? ['ONE SIZE'];
  const defaultSize = availableSizes.includes('M') ? 'M' : availableSizes[0];
  const isOneSize =
    availableSizes.length === 1 && availableSizes[0] === 'ONE SIZE';

  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('overflow-hidden');

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('overflow-hidden');
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => {
      onClose();
    }, 220);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#262626] bg-[#0a0a0a] md:grid-cols-2"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#262626] bg-[#0a0a0a]/90 text-[#f5f5f5] transition-colors hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        {/* Left: Product Image */}
        <div className="relative aspect-[3/4] w-full border-b border-[#262626] bg-[#141414] md:aspect-auto md:border-r md:border-b-0">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center contrast-110"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 border border-[#f5f5f5] bg-[#0a0a0a]/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#f5f5f5] uppercase">
              {product.badge}
            </span>
          )}
        </div>

        {/* Right: Product Info & Size Selector */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-neutral-500 uppercase">
              <span>{product.sku}</span>
              <span>/</span>
              <span>{product.category}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-3xl"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline justify-between border-b border-[#262626] pb-4">
              <span className="font-mono text-2xl font-bold text-[#f5f5f5]">
                ${product.price}
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-neutral-400 uppercase">
                {product.colorway}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-300">
              {product.description}
            </p>

            {/* Technical Spec */}
            <div className="mt-5 border border-[#262626] bg-[#111111] px-4 py-3">
              <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
                MATERIAL SPECIFICATION
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#f5f5f5]">
                {product.fabric}
              </p>
            </div>

            {/* Interactive Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#f5f5f5] uppercase">
                  {isOneSize ? 'SIZE' : 'SELECT SIZE'}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
                  {isOneSize
                    ? 'ADJUSTABLE / STANDARD FIT'
                    : 'BOXY FIT — TRUE TO SIZE'}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Select size"
                className={`mt-3 grid gap-2 ${
                  isOneSize ? 'grid-cols-1' : 'grid-cols-4'
                }`}
              >
                {availableSizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedSize(size)}
                      className={`cursor-pointer border py-3 font-mono text-xs font-bold tracking-[0.15em] uppercase transition-colors ${
                        isSelected
                          ? 'border-[#f5f5f5] bg-[#f5f5f5] text-[#0a0a0a]'
                          : 'border-[#262626] bg-[#0a0a0a] text-neutral-300 hover:border-neutral-500 hover:text-[#f5f5f5]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <div className="mt-8 space-y-3 border-t border-[#262626] pt-6">
            <button
              type="button"
              onClick={handleAdd}
              className="flex w-full cursor-pointer items-center justify-center gap-3 border border-[#f5f5f5] bg-[#f5f5f5] px-6 py-4 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.25} />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  <span>
                    ADD TO CART —{' '}
                    {isOneSize ? 'ONE SIZE' : `SIZE ${selectedSize}`} — $
                    {product.price}
                  </span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 font-mono text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>IN STOCK — SHIPS WITHIN 24 HOURS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
