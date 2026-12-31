import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import { formatINR } from '../utils/format';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export function MygWordmark({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`font-display text-2xl font-bold tracking-[-0.04em] inline-flex items-baseline whitespace-nowrap shrink-0 ${
        light ? 'text-white' : 'text-[#0B162C]'
      }`}
    >
      MYG
      <span className="inline-block w-1.5 h-1.5 ml-0.5 bg-[#2563EB] translate-y-[-1px]" aria-hidden="true" />
    </span>
  );
}

export function Navbar() {
  const { cartCount, wishlistCount } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link to="/" onClick={() => setMobileOpen(false)} aria-label="MYG Home" className="shrink-0">
          <MygWordmark />
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#334155]">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `myg-link-underline whitespace-nowrap shrink-0 py-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#0B162C] after:scale-x-100'
                    : 'text-[#475569] hover:text-[#0B162C]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Interactive Store Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileOpen(false);
            }}
            aria-label="Search products"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#0B162C] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-[#0B162C] hover:bg-[#F1F5F9] transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-sm bg-[#0B162C] text-white text-[10px] font-semibold tabular-nums flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-[#0B162C] hover:bg-[#F1F5F9] transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-sm bg-[#2563EB] text-white text-[10px] font-semibold tabular-nums flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            aria-label="My account"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#0B162C] hover:bg-[#F1F5F9] transition-colors"
          >
            <User className="w-[18px] h-[18px]" />
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#0B162C] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Inline Search Drawer */}
      {searchOpen && (
        <div className="border-t border-[#E2E8F0] bg-white shadow-lg">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search smartphones, OLED TVs, refrigerators, Sony, Apple..."
                  className="w-full h-11 pl-10 pr-4 text-sm text-[#0B162C] bg-[#F6F8FB] border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-11 px-5 bg-[#0B162C] text-white text-sm font-medium rounded-md hover:bg-[#14223D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="mt-4 divide-y divide-[#F1F5F9]">
              <p className="text-xs font-medium text-[#64748B] pb-2">
                {query.trim() ? 'Matching Products' : 'Popular Searches'}
              </p>
              {suggestions.length === 0 ? (
                <p className="py-4 text-sm text-[#64748B]">No matching products found for “{query}”.</p>
              ) : (
                suggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="py-2.5 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] px-2 -mx-2 rounded-md transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0B162C] truncate">{item.name}</p>
                      <p className="text-xs text-[#64748B]">{item.brand}</p>
                    </div>
                    <span className="text-sm font-semibold text-[#0B162C] tabular-nums shrink-0">
                      {formatINR(item.price)}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white">
          <nav className="px-4 py-4 flex flex-col divide-y divide-[#F1F5F9]">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 text-base font-medium transition-colors ${
                    isActive ? 'text-[#2563EB]' : 'text-[#0B162C]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
