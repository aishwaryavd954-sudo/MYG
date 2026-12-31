import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { testimonials } from '../data/testimonials';
import { studioImages } from '../data/media';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

export function HomePage() {
  const { subscribeNewsletter } = useStore();
  const [collectionTab, setCollectionTab] = useState<'bestseller' | 'new' | 'offer'>('bestseller');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const featuredProducts = useMemo(
    () => products.filter((p) => p.tags.includes('featured')).slice(0, 4),
    []
  );

  const tabProducts = useMemo(
    () => products.filter((p) => p.tags.includes(collectionTab)).slice(0, 4),
    [collectionTab]
  );

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    if (subscribeNewsletter(email)) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="bg-[#F6F8FB]">
      {/* Hero Section */}
      <section className="relative bg-[#0B162C] overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
          <img
            src={studioImages.heroLivingRoom}
            alt="Modern architectural living room featuring a frameless OLED television and wireless audio system"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B162C]/92 via-[#0B162C]/72 to-[#0B162C]/25"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-28">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#93C5FD] tracking-wide mb-4">
                Flagship Appliances · Delivered Across India
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-white leading-[1.08] tracking-[-0.025em] text-balance">
                Upgrade Your Lifestyle with MYG.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Discover smarter technology. Experience better living.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  className="h-12 px-7 inline-flex items-center justify-center gap-2 bg-[#2563EB] text-white text-sm font-semibold rounded-md hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="h-12 px-6 inline-flex items-center justify-center border border-white/30 text-white text-sm font-medium rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Explore Categories
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Service Commitments Bar */}
        <div className="bg-[#0F1E3A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-slate-200">
            <div className="flex flex-col">
              <span className="font-medium text-white">Insured Express Delivery</span>
              <span className="text-slate-400 text-xs mt-0.5">Free on orders above ₹15,000</span>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-white">Official Brand Warranty</span>
              <span className="text-slate-400 text-xs mt-0.5">100% sealed GST-invoiced stock</span>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-white">Expert Installation</span>
              <span className="text-slate-400 text-xs mt-0.5">TV mounting & appliance setup</span>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-white">Transparent INR Pricing</span>
              <span className="text-slate-400 text-xs mt-0.5">All prices inclusive of GST</span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-medium text-[#2563EB] mb-1.5">Curated Department Index</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] tracking-tight">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-sm font-medium text-[#0B162C] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            View all 12
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group bg-white border border-[#E2E8F0] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#CBD5E1]"
            >
              <ProductVisual
                image={cat.image}
                illustration={cat.illustration}
                alt={cat.name}
                className="aspect-[4/3] w-full"
                imgClassName="group-hover:scale-105"
              />
              <div className="px-3.5 py-3">
                <h3 className="text-sm font-medium text-[#0B162C] group-hover:text-[#2563EB] transition-colors truncate">
                  {cat.shortName}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="flex items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-medium text-[#2563EB] mb-1.5">Editors’ Selection</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] tracking-tight">
              Featured Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#0B162C] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            Shop all products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Special Offers Promotional Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="relative rounded-lg overflow-hidden bg-[#0B162C] min-h-[300px] flex items-end group">
            <img
              src={studioImages.oledTv}
              alt="OLED cinema television special offer"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/92 via-[#0B162C]/55 to-transparent"
            />
            <div className="relative z-10 p-7 sm:p-9 max-w-md">
              <p className="text-xs font-medium text-[#93C5FD] mb-2">Living Room Event · Save up to 20%</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Cinema-Grade OLED & Dolby Atmos
              </h3>
              <p className="mt-2.5 text-sm text-slate-200">
                Complimentary wall mounting and calibration included on select 55" and 65" displays.
              </p>
              <Link
                to="/shop?category=televisions"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#93C5FD] transition-colors"
              >
                Explore Televisions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden bg-[#14171F] min-h-[300px] flex items-end group">
            <img
              src={studioImages.smartRefrigerator}
              alt="Matte navy smart refrigerator offer"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B162C]/92 via-[#0B162C]/55 to-transparent"
            />
            <div className="relative z-10 p-7 sm:p-9 max-w-md">
              <p className="text-xs font-medium text-[#93C5FD] mb-2">Home Utility Suite · Exchange Bonus</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Quiet Cooling & Precision Care
              </h3>
              <p className="mt-2.5 text-sm text-slate-200">
                Up to ₹24,000 savings on matte-finish refrigerators and German front-load washers.
              </p>
              <Link
                to="/shop?collection=offer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#93C5FD] transition-colors"
              >
                Shop Special Offers
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers / New Arrivals / Offers Switcher */}
      <section className="bg-white border-y border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">
            <div>
              <p className="text-xs font-medium text-[#2563EB] mb-1.5">Curated Releases</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] tracking-tight">
                {collectionTab === 'bestseller'
                  ? 'Best-Selling Appliances'
                  : collectionTab === 'new'
                  ? 'New Arrivals'
                  : 'Special Offers'}
              </h2>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-md self-start"
              role="tablist"
              aria-label="Filter showcase collection"
            >
              {[
                { id: 'bestseller', label: 'Best Sellers' },
                { id: 'new', label: 'New Arrivals' },
                { id: 'offer', label: 'Special Offers' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={collectionTab === tab.id}
                  onClick={() => setCollectionTab(tab.id as 'bestseller' | 'new' | 'offer')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    collectionTab === tab.id
                      ? 'bg-white text-[#0B162C] shadow-sm'
                      : 'text-[#475569] hover:text-[#0B162C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tabProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to={`/shop?collection=${collectionTab}`}
              className="h-11 px-6 inline-flex items-center justify-center gap-2 border border-[#0B162C] text-[#0B162C] text-sm font-medium rounded-md hover:bg-[#0B162C] hover:text-white transition-colors"
            >
              View All {collectionTab === 'bestseller' ? 'Best Sellers' : collectionTab === 'new' ? 'New Arrivals' : 'Offers'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium text-[#2563EB] mb-1.5">Verified Owners</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] tracking-tight">
            Trusted in Modern Homes Across India
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="bg-white border border-[#E2E8F0] rounded-lg p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-0.5 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#2563EB] text-[#2563EB]" />
                  ))}
                </div>
                <blockquote className="text-sm sm:text-[15px] text-[#1E293B] leading-relaxed">
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 pt-4 border-t border-[#F1F5F9]">
                <p className="text-sm font-semibold text-[#0B162C]">{t.author}</p>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {t.role} · {t.city}
                </p>
                <p className="text-xs text-[#2563EB] mt-1">{t.productPurchased}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-[#0B162C] rounded-xl px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#93C5FD] mb-2">Private Dispatch</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Early Access to Flagship Releases
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Receive concise updates on new appliance launches, member-only savings, and showroom demonstrations.
            </p>
          </div>

          <div className="w-full max-w-md">
            {subscribed ? (
              <div className="flex items-center gap-3 bg-[#14223D] border border-slate-700 rounded-md px-4 py-3.5 text-sm text-white">
                <span className="w-5 h-5 rounded-full bg-[#2563EB] inline-flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-white" />
                </span>
                <span>Thank you — you are subscribed to MYG updates.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2" noValidate>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="flex-1 h-11 px-4 rounded-md bg-white text-[#0B162C] text-sm placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-md bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {emailError && <p className="text-xs text-red-300">{emailError}</p>}
                <p className="text-xs text-slate-400">No spam. Unsubscribe anytime in one click.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
