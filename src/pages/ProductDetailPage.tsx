import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { productBySlug, products } from '../data/products';
import { categoryMap } from '../data/categories';
import { useStore } from '../context/StoreContext';
import { formatINR, formatShortDate, getDiscountPercent } from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = slug ? productBySlug.get(slug) : undefined;
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colorOptions?.[0]
  );

  useEffect(() => {
    setQuantity(1);
    setSelectedColor(product?.colorOptions?.[0]);
  }, [product?.id, product?.colorOptions]);

  const related = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = products.filter(
      (p) => p.category !== product.category && p.tags.includes('featured')
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#0B162C]">Product not found</h1>
        <p className="mt-3 text-sm text-[#64748B]">
          The appliance you requested may have moved or is no longer available.
        </p>
        <Link
          to="/shop"
          className="mt-6 h-11 px-6 inline-flex items-center justify-center bg-[#0B162C] text-white text-sm font-medium rounded-md hover:bg-[#14223D] transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const category = categoryMap.get(product.category);
  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleBuyNow = () => {
    addToCart(product.id, quantity, selectedColor);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#F6F8FB] pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-[#64748B]">
            <Link to="/" className="hover:text-[#0B162C]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/shop" className="hover:text-[#0B162C]">Shop</Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link to={`/shop?category=${category.id}`} className="hover:text-[#0B162C]">
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0B162C] font-medium truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Contiguous Purchase Module */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Gallery Left */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
              <ProductVisual
                image={product.image}
                illustration={product.illustration}
                tone={product.accentTone}
                alt={product.name}
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>

          {/* Purchase Panel Right */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span className="font-semibold text-[#2563EB]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{category?.name}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0B162C] font-medium">
                {product.stockCount > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] leading-tight tracking-tight">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <div className="inline-flex items-center gap-1 font-medium text-[#0B162C] tabular-nums">
                <Star className="w-4 h-4 fill-[#2563EB] text-[#2563EB]" />
                {product.rating.toFixed(1)}
              </div>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[#64748B] tabular-nums">{product.reviewCount} verified reviews</span>
            </div>

            <div className="mt-6 pt-5 border-t border-[#F1F5F9]">
              <div className="flex items-baseline flex-wrap gap-3">
                <span className="font-display text-3xl font-semibold text-[#0B162C] tabular-nums">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-[#94A3B8] line-through tabular-nums">
                      {formatINR(product.originalPrice)}
                    </span>
                    <span className="text-sm font-semibold text-[#2563EB] tabular-nums">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Inclusive of all taxes (GST invoice provided)
              </p>
            </div>

            <p className="mt-5 text-sm text-[#475569] leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Color Finish Options */}
            {product.colorOptions && product.colorOptions.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#64748B] mb-2.5">
                  Finish: <span className="text-[#0B162C]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colorOptions.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        selectedColor === color
                          ? 'bg-[#0B162C] text-white border-[#0B162C]'
                          : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#0B162C]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Actions */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#CBD5E1] rounded-md h-11 bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full inline-flex items-center justify-center text-[#0B162C] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-[#0B162C] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-full inline-flex items-center justify-center text-[#0B162C] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity, selectedColor)}
                  className="flex-1 h-11 px-5 inline-flex items-center justify-center gap-2 bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-11 h-11 inline-flex items-center justify-center rounded-md border transition-colors shrink-0 cursor-pointer ${
                    saved
                      ? 'bg-[#0B162C] text-white border-[#0B162C]'
                      : 'bg-white text-[#0B162C] border-[#CBD5E1] hover:border-[#0B162C]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-11 inline-flex items-center justify-center bg-[#2563EB] text-white text-sm font-semibold rounded-md hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                Buy Now — {formatINR(product.price * quantity)}
              </button>
            </div>

            {/* Warranty & Delivery Info */}
            <div className="mt-7 pt-6 border-t border-[#F1F5F9] space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#0B162C]">Delivery & Installation</p>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    {product.deliveryInfo}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#0B162C]">Warranty Protection</p>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                    {product.warranty}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features & Specifications */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-7">
            <h2 className="font-display text-xl font-semibold text-[#0B162C] mb-5">
              Key Highlights
            </h2>
            <ul className="space-y-3">
              {product.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#334155] leading-relaxed">
                  <span className="w-5 h-5 rounded-sm bg-[#EEF2FF] text-[#2563EB] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg p-7">
            <h2 className="font-display text-xl font-semibold text-[#0B162C] mb-5">
              Technical Specifications
            </h2>
            <dl className="divide-y divide-[#F1F5F9]">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 grid grid-cols-[140px_1fr] sm:grid-cols-[180px_1fr] gap-4 text-sm"
                >
                  <dt className="text-[#64748B]">{spec.label}</dt>
                  <dd className="text-[#0B162C] font-medium tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-12 bg-white border border-[#E2E8F0] rounded-lg p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#F1F5F9]">
            <h2 className="font-display text-xl font-semibold text-[#0B162C]">
              Customer Reviews
            </h2>
            <span className="text-sm text-[#64748B] tabular-nums">
              Average rating {product.rating.toFixed(1)} / 5 ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="divide-y divide-[#F1F5F9]">
            {product.reviews.map((rev) => (
              <article key={rev.id} className="py-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                    ))}
                  </div>
                  <span className="text-xs text-[#94A3B8] tabular-nums">
                    {formatShortDate(rev.date)}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-[#0B162C]">{rev.title}</h3>
                <p className="mt-1 text-sm text-[#475569] leading-relaxed">{rev.comment}</p>
                <p className="mt-2 text-xs text-[#64748B]">
                  {rev.author} · {rev.city}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-[#0B162C] mb-7">
              You May Also Consider
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
