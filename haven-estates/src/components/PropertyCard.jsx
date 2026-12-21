import { ArrowUpRight, Heart } from 'lucide-react';
import { formatPrice } from '../data/properties';

export default function PropertyCard({
  property,
  isFeaturedSpan = false,
  isSaved,
  onToggleSave,
  onSelect,
}) {
  return (
    <article
      onClick={() => onSelect(property)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(property);
        }
      }}
      role="button"
      tabIndex={0}
      className={`group cursor-pointer flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9E7E53] rounded-sm ${
        isFeaturedSpan ? 'md:col-span-2' : ''
      }`}
    >
      {/* Architectural Photo Frame */}
      <div
        className={`relative overflow-hidden bg-[#EFECE4] rounded-sm border border-[#DDD8CE] ${
          isFeaturedSpan
            ? 'aspect-[4/3] md:aspect-[16/9]'
            : 'aspect-[4/3]'
        }`}
      >
        <img
          src={property.images[0]}
          alt={`${property.title} in ${property.location}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle bottom vignette on hover */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          aria-hidden="true"
        />

        {/* Minimal Status Tag */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-2.5 py-1 bg-[#F7F5F0]/92 backdrop-blur-sm border border-[#DDD8CE] text-[10px] uppercase tracking-[0.2em] text-[#1A1918] font-medium rounded-sm">
            {property.status}
          </span>
          {isFeaturedSpan && (
            <span className="hidden sm:inline-block px-2.5 py-1 bg-[#1A1918]/85 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] text-[#F7F5F0] rounded-sm">
              Featured Residence
            </span>
          )}
        </div>

        {/* Heart Favorite Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(property.id);
          }}
          aria-label={
            isSaved
              ? `Remove ${property.title} from saved residences`
              : `Save ${property.title} to favorites`
          }
          aria-pressed={isSaved}
          className="absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center bg-[#F7F5F0]/92 hover:bg-[#F7F5F0] backdrop-blur-sm border border-[#DDD8CE] rounded-sm transition-all duration-300 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-300 ${
              isSaved
                ? 'fill-[#9E7E53] text-[#9E7E53]'
                : 'text-[#1A1918] hover:text-[#9E7E53]'
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Editorial Metadata Below Image */}
      <div className="pt-4 sm:pt-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-serif text-2xl sm:text-[1.65rem] leading-none text-[#1A1918] tabular-nums">
              {formatPrice(property.price)}
            </p>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9E7E53] font-medium">
              {property.type}
            </span>
          </div>

          <div className="mt-2 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#1A1918] leading-snug group-hover:text-[#9E7E53] transition-colors duration-300">
                {property.title}
              </h3>
              <p className="mt-0.5 text-xs sm:text-[13px] text-[#4E4A45]">
                {property.location}
              </p>
            </div>
            <span className="mt-1 text-[#4A5550] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0">
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </span>
          </div>
        </div>

        {/* Hairline Divider & Inline Architectural Specs */}
        <div className="mt-4 pt-3.5 border-t border-[#DDD8CE] flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#4A5550] tabular-nums">
          <span>
            {property.bedrooms} BD · {property.bathrooms} BA ·{' '}
            {property.sqft.toLocaleString()} SQ FT
          </span>
          {isFeaturedSpan && (
            <span className="hidden sm:inline text-[#9E7E53] tracking-[0.18em]">
              {property.architect}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
