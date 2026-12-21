import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { PRICE_RANGES, PROPERTY_TYPES } from '../data/properties';
import PropertyCard from './PropertyCard';

const BEDROOM_OPTIONS = [
  { label: 'Any Bedrooms', value: 'all' },
  { label: '2+ Bedrooms', value: '2' },
  { label: '3+ Bedrooms', value: '3' },
  { label: '4+ Bedrooms', value: '4' },
  { label: '5+ Bedrooms', value: '5' },
];

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
];

export default function CollectionSection({
  properties,
  totalCount,
  searchQuery,
  onSearchChange,
  propertyType,
  onTypeChange,
  minBedrooms,
  onMinBedroomsChange,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortChange,
  onResetFilters,
  savedIds,
  onToggleSave,
  onSelectProperty,
}) {
  const activePills = [];

  if (searchQuery.trim()) {
    activePills.push({
      key: 'search',
      label: `Search: "${searchQuery.trim()}"`,
      onRemove: () => onSearchChange(''),
    });
  }
  if (propertyType !== 'All') {
    activePills.push({
      key: 'type',
      label: propertyType,
      onRemove: () => onTypeChange('All'),
    });
  }
  if (minBedrooms !== 'all') {
    activePills.push({
      key: 'bedrooms',
      label: `${minBedrooms}+ BD`,
      onRemove: () => onMinBedroomsChange('all'),
    });
  }
  if (maxPrice !== 'all') {
    const found = PRICE_RANGES.find((r) => r.value === maxPrice);
    activePills.push({
      key: 'price',
      label: found ? found.label : maxPrice,
      onRemove: () => onMaxPriceChange('all'),
    });
  }

  const hasActiveFilters = activePills.length > 0 || sortBy !== 'featured';

  return (
    <section
      id="collection"
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-20 sm:py-28 scroll-mt-20"
    >
      {/* Section Header with Editorial Hairline */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DDD8CE]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E7E53] font-medium mb-3">
            Curated Collection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1918] leading-[1.08]">
            Selected Residences
          </h2>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#4A5550] tabular-nums">
          Showing {properties.length} of {totalCount} Properties
        </p>
      </div>

      {/* Synced Filter Bar */}
      <div className="py-6 border-b border-[#DDD8CE] flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Type Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by property type"
          >
            {PROPERTY_TYPES.map((type) => {
              const active = propertyType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => onTypeChange(type)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] rounded-sm border transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#1A1918] text-[#F7F5F0] border-[#1A1918]'
                      : 'bg-transparent text-[#4E4A45] border-[#DDD8CE] hover:border-[#1A1918] hover:text-[#1A1918]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Bedrooms, Price, Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#4A5550] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span className="hidden sm:inline">Refine</span>
            </div>

            <select
              aria-label="Minimum bedrooms"
              value={minBedrooms}
              onChange={(e) => onMinBedroomsChange(e.target.value)}
              className="h-10 px-3 bg-[#F7F5F0] border border-[#DDD8CE] hover:border-[#1A1918] rounded-sm text-xs text-[#1A1918] focus:outline-none focus:border-[#9E7E53] cursor-pointer"
            >
              {BEDROOM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Maximum price"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              className="h-10 px-3 bg-[#F7F5F0] border border-[#DDD8CE] hover:border-[#1A1918] rounded-sm text-xs text-[#1A1918] focus:outline-none focus:border-[#9E7E53] cursor-pointer tabular-nums"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort properties"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="h-10 px-3 bg-[#F7F5F0] border border-[#DDD8CE] hover:border-[#1A1918] rounded-sm text-xs text-[#1A1918] focus:outline-none focus:border-[#9E7E53] cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Pill Indicators + Reset Button */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {activePills.map((pill) => (
                <span
                  key={pill.key}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EFECE4] border border-[#DDD8CE] text-[11px] text-[#1A1918] rounded-sm"
                >
                  <span>{pill.label}</span>
                  <button
                    type="button"
                    onClick={pill.onRemove}
                    className="text-[#4E4A45] hover:text-[#1A1918] cursor-pointer"
                    aria-label={`Remove ${pill.label} filter`}
                  >
                    <X className="w-3 h-3" strokeWidth={1.8} />
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#9E7E53] hover:text-[#1A1918] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Asymmetric Bento Editorial Grid */}
      {properties.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-y-14">
          {properties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFeaturedSpan={
                index === 0 && property.featured && properties.length >= 2
              }
              isSaved={savedIds.includes(property.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      ) : (
        <div className="mt-14 py-20 px-6 text-center border border-[#DDD8CE] bg-[#EFECE4]/50 rounded-sm">
          <p className="font-serif text-3xl text-[#1A1918]">
            No residences match your current criteria.
          </p>
          <p className="mt-3 text-sm text-[#4E4A45] max-w-md mx-auto">
            Try widening your price ceiling or clearing a filter to explore our
            full architectural portfolio.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#1A1918] hover:bg-[#4A5550] text-[#F7F5F0] text-xs uppercase tracking-[0.2em] rounded-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
}
