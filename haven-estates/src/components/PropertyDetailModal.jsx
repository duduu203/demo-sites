import { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { formatPrice } from '../data/properties';

export default function PropertyDetailModal({
  property,
  isSaved,
  onToggleSave,
  onClose,
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    date: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Lock body scroll and listen for Escape key
  useEffect(() => {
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
  }, [onClose]);

  const images = property.images;
  const currentImage = images[activeImageIndex] || images[0];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.date) {
      return;
    }
    setSubmitted(true);
  };

  const specs = [
    { label: 'Bedrooms', value: `${property.bedrooms}` },
    { label: 'Bathrooms', value: `${property.bathrooms}` },
    { label: 'Interior', value: `${property.sqft.toLocaleString()} Sq Ft` },
    { label: 'Site / Grounds', value: property.lotSize },
    { label: 'Year Completed', value: `${property.yearBuilt}` },
    { label: 'Architecture', value: property.architect },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1918]/65 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      onClick={onClose}
    >
      {/* Wide Editorial Slide-Over Sheet */}
      <div
        className="relative w-full max-w-5xl h-full bg-[#F7F5F0] border-l border-[#DDD8CE] overflow-y-auto animate-slide-in-right shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Action Bar */}
        <div className="sticky top-0 z-20 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DDD8CE] px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2.5 py-1 bg-[#EFECE4] border border-[#DDD8CE] text-[10px] uppercase tracking-[0.2em] text-[#1A1918] rounded-sm shrink-0">
              {property.status}
            </span>
            <p className="text-xs uppercase tracking-[0.18em] text-[#4A5550] truncate">
              {property.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 border rounded-sm text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                isSaved
                  ? 'border-[#9E7E53] bg-[#9E7E53]/10 text-[#1A1918]'
                  : 'border-[#DDD8CE] hover:border-[#1A1918] text-[#1A1918]'
              }`}
              aria-pressed={isSaved}
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  isSaved ? 'fill-[#9E7E53] text-[#9E7E53]' : 'text-[#1A1918]'
                }`}
                strokeWidth={1.6}
              />
              <span className="hidden sm:inline">
                {isSaved ? 'Saved' : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="w-9 h-9 inline-flex items-center justify-center border border-[#DDD8CE] hover:border-[#1A1918] bg-[#F7F5F0] rounded-sm text-[#1A1918] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
          {/* Interactive Photo Gallery Switcher */}
          <div>
            <div className="relative aspect-[16/10] bg-[#EFECE4] border border-[#DDD8CE] rounded-sm overflow-hidden">
              <img
                src={currentImage}
                alt={`${property.title} — view ${activeImageIndex + 1}`}
                className="w-full h-full object-cover transition-opacity duration-300"
              />

              {/* Gallery Prev / Next Controls */}
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous photograph"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#F7F5F0]/90 hover:bg-[#F7F5F0] border border-[#DDD8CE] rounded-sm text-[#1A1918] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next photograph"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#F7F5F0]/90 hover:bg-[#F7F5F0] border border-[#DDD8CE] rounded-sm text-[#1A1918] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 bg-[#1A1918]/80 text-[#F7F5F0] text-[10px] uppercase tracking-[0.2em] tabular-nums rounded-sm">
                0{activeImageIndex + 1} / 0{images.length}
              </div>
            </div>

            {/* Clickable Thumbnails */}
            <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
              {images.map((img, idx) => {
                const isActive = idx === activeImageIndex;
                return (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View photograph ${idx + 1}`}
                    className={`relative aspect-[16/10] overflow-hidden rounded-sm border transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#9E7E53] ring-1 ring-[#9E7E53]'
                        : 'border-[#DDD8CE] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${property.title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Header Block */}
          <div className="mt-8 pb-8 border-b border-[#DDD8CE] flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9E7E53] font-medium mb-2">
                {property.type} · {property.architect}
              </p>
              <h2
                id="property-modal-title"
                className="font-serif text-3xl sm:text-5xl text-[#1A1918] leading-[1.06]"
              >
                {property.title}
              </h2>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-sm text-[#4E4A45]">
                <MapPin className="w-3.5 h-3.5 text-[#9E7E53]" strokeWidth={1.6} />
                {property.location}
              </p>
            </div>

            <div className="md:text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1">
                Offering Price
              </p>
              <p className="font-serif text-3xl sm:text-4xl text-[#1A1918] tabular-nums">
                {formatPrice(property.price)}
              </p>
            </div>
          </div>

          {/* Two-Column Editorial Detail Layout */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Column: Narrative, Spec Sheet, Amenities */}
            <div className="lg:col-span-7 space-y-10">
              {/* Architectural Narrative */}
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4A5550] font-medium mb-4 font-sans">
                  Architectural Narrative
                </h3>
                <p className="text-[15px] leading-[1.8] text-[#1A1918]/90 font-light">
                  {property.description}
                </p>
              </div>

              {/* Hairline-Divided Spec Sheet */}
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4A5550] font-medium mb-4 font-sans">
                  Residence Specifications
                </h3>
                <dl className="border-t border-b border-[#DDD8CE] divide-y divide-[#DDD8CE]">
                  {specs.map((item) => (
                    <div
                      key={item.label}
                      className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#4E4A45] text-xs uppercase tracking-[0.14em]">
                        {item.label}
                      </dt>
                      <dd className="text-[#1A1918] font-medium text-right tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Curated Amenities */}
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#4A5550] font-medium mb-4 font-sans">
                  Curated Amenities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2.5 text-sm text-[#1A1918]/90"
                    >
                      <span className="mt-2 w-1.5 h-1.5 bg-[#9E7E53] shrink-0" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Private Agent Card & Viewing Request Form */}
            <div className="lg:col-span-5">
              <div className="border border-[#DDD8CE] bg-[#EFECE4]/55 rounded-sm p-6 sm:p-7 space-y-6">
                {/* Private Agent Card */}
                <div className="pb-6 border-b border-[#DDD8CE]">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E7E53] font-medium mb-4">
                    Private Representation
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={property.agent.avatar}
                      alt={property.agent.name}
                      className="w-14 h-14 object-cover rounded-sm border border-[#DDD8CE] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-serif text-xl text-[#1A1918] leading-tight">
                        {property.agent.name}
                      </p>
                      <p className="text-xs text-[#4E4A45] mt-0.5">
                        {property.agent.role}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5 text-xs text-[#4E4A45]">
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#9E7E53]" strokeWidth={1.6} />
                      <span className="tabular-nums">{property.agent.phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#9E7E53]" strokeWidth={1.6} />
                      <span>{property.agent.email}</span>
                    </p>
                  </div>
                </div>

                {/* Request a Private Viewing Form */}
                {submitted ? (
                  <div className="py-4 space-y-4 animate-fade-in">
                    <div className="w-10 h-10 bg-[#1A1918] text-[#F7F5F0] rounded-sm flex items-center justify-center">
                      <Check className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h4 className="font-serif text-2xl text-[#1A1918]">
                      Private Viewing Requested
                    </h4>
                    <p className="text-sm text-[#4E4A45] leading-relaxed">
                      Thank you,{' '}
                      <span className="text-[#1A1918] font-medium">
                        {formState.name}
                      </span>
                      . {property.agent.name} has received your request to tour{' '}
                      <span className="text-[#1A1918] font-medium">
                        {property.title}
                      </span>{' '}
                      on{' '}
                      <span className="text-[#1A1918] font-medium tabular-nums">
                        {formState.date}
                      </span>{' '}
                      and will confirm privately via{' '}
                      <span className="text-[#1A1918]">{formState.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: '', email: '', date: '' });
                      }}
                      className="text-[11px] uppercase tracking-[0.18em] text-[#9E7E53] hover:text-[#1A1918] transition-colors cursor-pointer"
                    >
                      Schedule another date
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h4 className="font-serif text-2xl text-[#1A1918]">
                        Request a Private Viewing
                      </h4>
                      <p className="mt-1 text-xs text-[#4E4A45]">
                        Discreet in-person or live architectural walkthroughs by
                        appointment.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="viewing-name"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="viewing-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Alexandria Mercer"
                        className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#DDD8CE] focus:border-[#9E7E53] rounded-sm text-sm text-[#1A1918] placeholder:text-[#4E4A45]/50 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="viewing-email"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="viewing-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="alexandria@domain.com"
                        className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#DDD8CE] focus:border-[#9E7E53] rounded-sm text-sm text-[#1A1918] placeholder:text-[#4E4A45]/50 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="viewing-date"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#4A5550] mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <div className="relative">
                        <input
                          id="viewing-date"
                          type="date"
                          required
                          value={formState.date}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, date: e.target.value }))
                          }
                          className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#DDD8CE] focus:border-[#9E7E53] rounded-sm text-sm text-[#1A1918] focus:outline-none tabular-nums"
                        />
                        <Calendar
                          className="w-4 h-4 text-[#9E7E53] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block opacity-0"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-[#1A1918] hover:bg-[#4A5550] text-[#F7F5F0] text-xs uppercase tracking-[0.2em] font-medium rounded-sm transition-colors duration-300 cursor-pointer"
                    >
                      Confirm Private Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
