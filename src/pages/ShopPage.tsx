import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { formatINR } from '../utils/format';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

const MAX_PRICE = 250000;

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const activeCollection = searchParams.get('collection') || 'all';
  const urlQuery = searchParams.get('q') || '';

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const brands = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.brand))).sort();
    return unique;
  }, []);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSearchInput('');
    setMaxPrice(MAX_PRICE);
    setSelectedBrand('all');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = (searchInput || urlQuery).trim().toLowerCase();

    const list = products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeCollection !== 'all' && !p.tags.includes(activeCollection as 'featured' | 'bestseller' | 'new' | 'offer')) {
        return false;
      }
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.shortDescription} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'discount':
        sorted.sort((a, b) => {
          const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
          const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
          return db - da;
        });
        break;
      default:
        sorted.sort((a, b) => Number(b.tags.includes('featured')) - Number(a.tags.includes('featured')));
    }
    return sorted;
  }, [activeCategory, activeCollection, maxPrice, searchInput, selectedBrand, sortBy, urlQuery]);

  const activeCategoryName =
    activeCategory === 'all'
      ? activeCollection === 'bestseller'
        ? 'Best Sellers'
        : activeCollection === 'new'
        ? 'New Arrivals'
        : activeCollection === 'offer'
        ? 'Special Offers'
        : 'All Digital Appliances'
      : categories.find((c) => c.id === activeCategory)?.name || 'Products';

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeCollection !== 'all' ||
    selectedBrand !== 'all' ||
    maxPrice < MAX_PRICE ||
    Boolean(searchInput || urlQuery);

  return (
    <div className="bg-[#F6F8FB] min-h-[75vh]">
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs font-medium text-[#2563EB] mb-1.5">MYG Collection</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] tracking-tight">
                {activeCategoryName}
              </h1>
              <p className="mt-1.5 text-sm text-[#64748B] tabular-nums">
                Showing {filteredProducts.length} of {products.length} appliances
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    if (!e.target.value && urlQuery) updateParam('q', '');
                  }}
                  placeholder="Filter by product or brand..."
                  className="w-full h-10 pl-9 pr-3 text-sm bg-[#F6F8FB] border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-10 px-3 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0B162C] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Biggest Savings</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileFilterOpen((prev) => !prev)}
                className="lg:hidden h-10 px-4 inline-flex items-center justify-center gap-2 border border-[#CBD5E1] rounded-md text-sm font-medium text-[#0B162C] bg-white cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          {/* Filters Sidebar */}
          <aside
            className={`bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-7 ${
              mobileFilterOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-[#0B162C]">Filters</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-[#2563EB] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-xs font-semibold text-[#64748B] mb-3">Categories</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      updateParam('category', 'all');
                      updateParam('collection', 'all');
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                      activeCategory === 'all' && activeCollection === 'all'
                        ? 'bg-[#0B162C] text-white font-medium'
                        : 'text-[#334155] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => {
                        updateParam('category', cat.id);
                        updateParam('collection', 'all');
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                        activeCategory === cat.id
                          ? 'bg-[#0B162C] text-white font-medium'
                          : 'text-[#334155] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Collection Filter */}
            <div className="pt-5 border-t border-[#F1F5F9]">
              <h3 className="text-xs font-semibold text-[#64748B] mb-3">Collection</h3>
              <div className="space-y-1.5 text-sm">
                {[
                  { id: 'all', label: 'All Releases' },
                  { id: 'bestseller', label: 'Best Sellers' },
                  { id: 'new', label: 'New Arrivals' },
                  { id: 'offer', label: 'Special Offers' },
                ].map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => updateParam('collection', col.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                      activeCollection === col.id
                        ? 'bg-[#EEF2FF] text-[#2563EB] font-medium'
                        : 'text-[#334155] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="pt-5 border-t border-[#F1F5F9]">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-[#64748B]">Max Price</h3>
                <span className="text-xs font-semibold text-[#0B162C] tabular-nums">
                  {formatINR(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={20000}
                max={MAX_PRICE}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#2563EB] cursor-pointer"
                aria-label="Maximum price filter"
              />
              <div className="flex justify-between text-[11px] text-[#94A3B8] tabular-nums mt-1">
                <span>₹20,000</span>
                <span>₹2,50,000</span>
              </div>
            </div>

            {/* Brand Filter */}
            <div className="pt-5 border-t border-[#F1F5F9]">
              <h3 className="text-xs font-semibold text-[#64748B] mb-2.5">Brand</h3>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filter by brand"
                className="w-full h-10 px-3 text-sm bg-[#F6F8FB] border border-[#CBD5E1] rounded-md text-[#0B162C] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <div>
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-14 text-center">
                <h2 className="font-display text-xl font-semibold text-[#0B162C]">
                  No appliances match these filters
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Try adjusting your search term, brand, or maximum price ceiling.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-10 px-5 bg-[#0B162C] text-white text-sm font-medium rounded-md hover:bg-[#14223D] transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
