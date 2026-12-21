import { useEffect } from 'react';
import { ArrowUpRight, Heart, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/properties';

export default function SavedDrawer({
  isOpen,
  onClose,
  savedProperties,
  onRemove,
  onSelectProperty,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1918]/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F7F5F0] border-l border-[#DDD8CE] flex flex-col animate-slide-in-right shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-6 border-b border-[#DDD8CE] flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E7E53] font-medium">
              Personal Folio
            </p>
            <h2
              id="saved-drawer-title"
              className="font-serif text-2xl sm:text-3xl text-[#1A1918] mt-0.5"
            >
              Saved Residences ({savedProperties.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved residences drawer"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#DDD8CE] hover:border-[#1A1918] rounded-sm text-[#1A1918] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Saved List */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {savedProperties.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 border border-[#DDD8CE] bg-[#EFECE4] rounded-sm flex items-center justify-center mb-5">
                <Heart className="w-5 h-5 text-[#9E7E53]" strokeWidth={1.5} />
              </div>
              <p className="font-serif text-2xl text-[#1A1918]">
                Your folio is currently empty.
              </p>
              <p className="mt-2 text-xs text-[#4E4A45] max-w-xs leading-relaxed">
                Select the heart icon on any residence to curate a private
                shortlist for comparison or viewing.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 bg-[#1A1918] hover:bg-[#4A5550] text-[#F7F5F0] text-[11px] uppercase tracking-[0.2em] rounded-sm transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#DDD8CE]">
              {savedProperties.map((property) => (
                <li key={property.id} className="py-5 first:pt-0">
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProperty(property);
                      }}
                      className="w-24 h-20 shrink-0 overflow-hidden rounded-sm border border-[#DDD8CE] bg-[#EFECE4] cursor-pointer group"
                    >
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="font-serif text-lg text-[#1A1918] leading-snug truncate">
                          {property.title}
                        </p>
                        <p className="text-xs text-[#4E4A45] truncate">
                          {property.location}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-serif text-lg text-[#1A1918] tabular-nums">
                          {formatPrice(property.price)}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectProperty(property);
                            }}
                            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#1A1918] hover:text-[#9E7E53] transition-colors cursor-pointer"
                          >
                            <span>View</span>
                            <ArrowUpRight className="w-3 h-3" strokeWidth={1.6} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(property.id)}
                            aria-label={`Remove ${property.title} from saved`}
                            className="p-1.5 text-[#4E4A45] hover:text-[#1A1918] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {savedProperties.length > 0 && (
          <div className="px-6 py-4 border-t border-[#DDD8CE] bg-[#EFECE4]/60 text-[11px] text-[#4E4A45] flex items-center justify-between">
            <span>Saved locally in your browser</span>
            <span className="uppercase tracking-[0.16em] text-[#9E7E53]">
              Private Folio
            </span>
          </div>
        )}
      </aside>
    </div>
  );
}
