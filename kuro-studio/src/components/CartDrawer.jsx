import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  const [checkoutOrder, setCheckoutOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  const handleClose = () => {
    setCheckoutOrder(null);
    onClose();
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    const orderNumber = `KS-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
    setCheckoutOrder({
      orderNumber,
      itemCount,
      total: subtotal,
    });
    onClearCart();
  };

  const qualifiesForFreeShipping = subtotal >= 250;

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen
          ? 'pointer-events-auto bg-black/75 opacity-100 backdrop-blur-xs'
          : 'pointer-events-none bg-black/0 opacity-0'
      }`}
      onClick={handleClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-0 right-0 flex h-full w-full max-w-md flex-col border-l border-[#262626] bg-[#0a0a0a] transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#262626] px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-4 w-4 text-[#f5f5f5]" strokeWidth={1.75} />
            <h2 className="font-display text-sm font-bold tracking-[0.2em] text-[#f5f5f5] uppercase">
              SHOPPING BAG
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#262626] text-[#f5f5f5] transition-colors hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Shipping Status Bar */}
        {!checkoutOrder && items.length > 0 && (
          <div className="border-b border-[#262626] bg-[#111111] px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-neutral-300 uppercase">
            {qualifiesForFreeShipping
              ? '✓ UNLOCKED: COMPLIMENTARY EXPRESS DISPATCH'
              : `ADD $${250 - subtotal} MORE FOR FREE EXPRESS DISPATCH`}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkoutOrder ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#f5f5f5] bg-[#111111]">
                <CheckCircle2
                  className="h-7 w-7 text-[#f5f5f5]"
                  strokeWidth={1.75}
                />
              </div>
              <p className="mt-6 font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
                ORDER CONFIRMED
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#f5f5f5] uppercase">
                DISPATCH SCHEDULED
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">
                Thank you for ordering from KURO STUDIO. Your archive pieces are
                being prepared at our Tokyo studio.
              </p>

              <div className="mt-6 w-full border border-[#262626] bg-[#111111] p-4 text-left font-mono text-xs">
                <div className="flex justify-between py-1">
                  <span className="text-neutral-500">REFERENCE</span>
                  <span className="font-bold text-[#f5f5f5]">
                    {checkoutOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-neutral-500">ITEMS</span>
                  <span className="text-[#f5f5f5]">
                    {checkoutOrder.itemCount}
                  </span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[#262626] pt-2">
                  <span className="text-neutral-500">TOTAL CHARGED</span>
                  <span className="font-bold text-[#f5f5f5]">
                    ${checkoutOrder.total}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-8 w-full cursor-pointer border border-[#f5f5f5] bg-[#f5f5f5] px-6 py-3.5 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
              >
                CONTINUE EXPLORING
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#262626] text-neutral-600">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="mt-5 font-display text-lg font-bold tracking-tight text-[#f5f5f5] uppercase">
                YOUR BAG IS EMPTY
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-neutral-500 uppercase">
                SELECT ANY GARMENT FROM THE AW26 CATALOG TO BEGIN YOUR ORDER.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 cursor-pointer border border-[#262626] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#f5f5f5] uppercase transition-colors hover:border-[#f5f5f5]"
              >
                BROWSE COLLECTION
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#262626] border-y border-[#262626]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5">
                  <div className="h-24 w-20 shrink-0 overflow-hidden border border-[#262626] bg-[#141414]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-xs font-bold tracking-tight text-[#f5f5f5] uppercase sm:text-sm">
                          {item.name}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-neutral-400 uppercase">
                          {item.size === 'ONE SIZE'
                            ? 'ONE SIZE'
                            : `SIZE: ${item.size}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name} (${item.size})`}
                        className="cursor-pointer p-1 text-neutral-500 transition-colors hover:text-[#f5f5f5]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="inline-flex items-center border border-[#262626]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-neutral-400 transition-colors hover:bg-[#1a1a1a] hover:text-[#f5f5f5]"
                        >
                          <Minus className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <span className="flex h-7 min-w-8 items-center justify-center border-x border-[#262626] font-mono text-xs font-bold text-[#f5f5f5]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-neutral-400 transition-colors hover:bg-[#1a1a1a] hover:text-[#f5f5f5]"
                        >
                          <Plus className="h-3 w-3" strokeWidth={2} />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-bold text-[#f5f5f5]">
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {!checkoutOrder && items.length > 0 && (
          <div className="border-t border-[#262626] bg-[#0a0a0a] p-6">
            <div className="space-y-2 pb-4 font-mono text-xs">
              <div className="flex items-center justify-between text-neutral-400">
                <span>SHIPPING</span>
                <span>{qualifiesForFreeShipping ? 'FREE' : 'CALCULATED'}</span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-[#f5f5f5]">
                <span>SUBTOTAL</span>
                <span>${subtotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="group flex w-full cursor-pointer items-center justify-center gap-3 border border-[#f5f5f5] bg-[#f5f5f5] px-6 py-4 text-xs font-bold tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#0a0a0a] hover:text-[#f5f5f5]"
            >
              <span>CHECKOUT</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={2}
              />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
