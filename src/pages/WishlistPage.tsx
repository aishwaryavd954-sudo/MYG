import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { productById } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = wishlist
    .map((id) => productById.get(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#F6F8FB] min-h-[75vh] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#2563EB] mb-1">Saved Items</p>
            <h1 className="font-display text-3xl font-semibold text-[#0B162C] tracking-tight">
              Your Wishlist ({savedProducts.length})
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <Link
              to="/shop"
              className="text-sm font-medium text-[#0B162C] hover:text-[#2563EB] inline-flex items-center gap-1.5"
            >
              Continue browsing
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="max-w-md mx-auto bg-white border border-[#E2E8F0] rounded-lg p-12 text-center my-10">
            <div className="w-12 h-12 mx-auto rounded-md bg-[#F1F5F9] text-[#0B162C] inline-flex items-center justify-center mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#0B162C]">
              Nothing saved yet
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Tap the heart icon on any appliance to keep track of favorites and compare prices later.
            </p>
            <Link
              to="/shop"
              className="mt-6 h-11 px-6 inline-flex items-center justify-center gap-2 bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors"
            >
              Explore Appliances
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
