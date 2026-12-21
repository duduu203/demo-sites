import { useEffect, useMemo, useState } from 'react';
import CollectionSection from './components/CollectionSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import NeighborhoodsAndStats from './components/NeighborhoodsAndStats';
import PropertyDetailModal from './components/PropertyDetailModal';
import SavedDrawer from './components/SavedDrawer';
import { PROPERTIES } from './data/properties';

const STORAGE_KEY = 'haven-estates-saved-ids';

function loadSavedIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('All');
  const [minBedrooms, setMinBedrooms] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const [savedIds, setSavedIds] = useState(loadSavedIds);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage write errors in private browsing modes
    }
  }, [savedIds]);

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setPropertyType('All');
    setMinBedrooms('all');
    setMaxPrice('all');
    setSortBy('featured');
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectNeighborhood = (query) => {
    setSearchQuery(query);
    setPropertyType('All');
    setMinBedrooms('all');
    setMaxPrice('all');
    scrollToCollection();
  };

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PROPERTIES.filter((property) => {
      if (query) {
        const haystack =
          `${property.title} ${property.location} ${property.city} ${property.neighborhood} ${property.type} ${property.architect}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (propertyType !== 'All' && property.type !== propertyType) {
        return false;
      }

      if (minBedrooms !== 'all' && property.bedrooms < Number(minBedrooms)) {
        return false;
      }

      if (maxPrice !== 'all' && property.price > Number(maxPrice)) {
        return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    return [...filtered].sort(
      (a, b) => Number(b.featured) - Number(a.featured)
    );
  }, [searchQuery, propertyType, minBedrooms, maxPrice, sortBy]);

  const savedProperties = useMemo(
    () => PROPERTIES.filter((p) => savedIds.includes(p.id)),
    [savedIds]
  );

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1A1918] flex flex-col">
      <Header
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <main className="flex-1">
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          propertyType={propertyType}
          onTypeChange={setPropertyType}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          onExplore={scrollToCollection}
        />

        <CollectionSection
          properties={filteredProperties}
          totalCount={PROPERTIES.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          propertyType={propertyType}
          onTypeChange={setPropertyType}
          minBedrooms={minBedrooms}
          onMinBedroomsChange={setMinBedrooms}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectProperty={setSelectedProperty}
        />

        <NeighborhoodsAndStats
          onSelectNeighborhood={handleSelectNeighborhood}
        />
      </main>

      <Footer />

      <SavedDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedProperties={savedProperties}
        onRemove={handleToggleSave}
        onSelectProperty={setSelectedProperty}
      />

      {selectedProperty && (
        <PropertyDetailModal
          key={selectedProperty.id}
          property={selectedProperty}
          isSaved={savedIds.includes(selectedProperty.id)}
          onToggleSave={handleToggleSave}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
