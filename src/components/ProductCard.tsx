import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/store';
import { useStore } from '../context/StoreContext';
import { formatINR, getDiscountPercent } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="group flex flex-col bg-white border border-[#E2E8F0] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <Link to={`/product/${product.slug}`} className="block">
          <ProductVisual
            image={product.image}
            illustration={product.illustration}
            tone={product.accentTone}
            alt={product.name}
            className="aspect-[4/3] w-full"
            imgClassName="group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${
            saved
              ? 'bg-[#0B162C] text-white'
              : 'bg-white/90 text-[#0B162C] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] mb-1.5">
          <span className="font-medium truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#334155]">
            <Star className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="font-display text-base font-semibold text-[#0B162C] leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-sm text-[#475569] leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] flex items-baseline flex-wrap gap-x-2 gap-y-1">
          <span className="font-display text-lg font-semibold text-[#0B162C] tabular-nums">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-xs text-[#94A3B8] line-through tabular-nums">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-xs font-medium text-[#2563EB] tabular-nums">
                {discount}% off
              </span>
            </>
          )}
        </div>

        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            className="h-10 px-4 inline-flex items-center justify-center gap-2 bg-[#0B162C] text-white text-sm font-medium rounded-md hover:bg-[#14223D] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            Add to Cart
          </button>
          <Link
            to={`/product/${product.slug}`}
            className="h-10 px-3.5 inline-flex items-center justify-center border border-[#CBD5E1] text-[#0B162C] text-sm font-medium rounded-md hover:border-[#0B162C] transition-colors whitespace-nowrap shrink-0"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
