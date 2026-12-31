import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { productById } from '../data/products';
import { formatINR } from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';

export function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    shippingFee,
    estimatedGst,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const enriched = cart
    .map((item) => {
      const product = productById.get(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (enriched.length === 0) {
    return (
      <div className="bg-[#F6F8FB] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white border border-[#E2E8F0] rounded-lg p-10 text-center">
          <div className="w-12 h-12 mx-auto rounded-md bg-[#F1F5F9] text-[#0B162C] inline-flex items-center justify-center mb-4">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#0B162C]">Your cart is empty</h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Explore MYG smartphones, OLED displays, and home appliances to build your setup.
          </p>
          <Link
            to="/shop"
            className="mt-6 h-11 px-6 inline-flex items-center justify-center gap-2 bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors"
          >
            Browse Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F8FB] min-h-[75vh] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium text-[#2563EB] mb-1">Order Bag</p>
          <h1 className="font-display text-3xl font-semibold text-[#0B162C] tracking-tight">
            Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* Items List */}
          <div className="bg-white border border-[#E2E8F0] rounded-lg divide-y divide-[#E2E8F0]">
            {enriched.map(({ product, quantity, selectedColor }) => (
              <div
                key={product.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="w-full sm:w-32 shrink-0 rounded-md overflow-hidden border border-[#E2E8F0]"
                >
                  <ProductVisual
                    image={product.image}
                    illustration={product.illustration}
                    tone={product.accentTone}
                    alt={product.name}
                    className="aspect-[4/3] w-full"
                  />
                </Link>

                <div className="flex-1 min-w-0 w-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#64748B] font-medium">{product.brand}</p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-display text-base sm:text-lg font-semibold text-[#0B162C] hover:text-[#2563EB] transition-colors block truncate"
                      >
                        {product.name}
                      </Link>
                      {selectedColor && (
                        <p className="text-xs text-[#64748B] mt-0.5">Finish: {selectedColor}</p>
                      )}
                    </div>
                    <p className="font-display text-lg font-semibold text-[#0B162C] tabular-nums shrink-0">
                      {formatINR(product.price * quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center border border-[#CBD5E1] rounded-md h-9 bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-9 h-full inline-flex items-center justify-center text-[#0B162C] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-9 h-full inline-flex items-center justify-center text-[#0B162C] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#0B162C] transition-colors cursor-pointer"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isWishlisted(product.id) ? 'fill-[#2563EB] text-[#2563EB]' : ''}`} />
                        {isWishlisted(product.id) ? 'Saved' : 'Save for later'}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex items-center gap-1.5 text-[#64748B] hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="bg-white border border-[#E2E8F0] rounded-lg p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold text-[#0B162C] pb-4 border-b border-[#F1F5F9]">
              Order Summary
            </h2>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#475569]">Subtotal ({cartCount} items)</dt>
                <dd className="font-medium text-[#0B162C] tabular-nums">{formatINR(cartSubtotal)}</dd>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-[#2563EB]">
                  <dt>Total Savings</dt>
                  <dd className="font-medium tabular-nums">−{formatINR(cartDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[#475569]">Shipping</dt>
                <dd className="font-medium text-[#0B162C] tabular-nums">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </dd>
              </div>
              <div className="flex justify-between text-xs text-[#64748B]">
                <dt>Includes GST (18%)</dt>
                <dd className="tabular-nums">{formatINR(estimatedGst)}</dd>
              </div>
              <div className="pt-4 border-t border-[#E2E8F0] flex justify-between items-baseline">
                <dt className="font-display text-base font-semibold text-[#0B162C]">Total</dt>
                <dd className="font-display text-2xl font-semibold text-[#0B162C] tabular-nums">
                  {formatINR(cartTotal)}
                </dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="mt-6 w-full h-12 inline-flex items-center justify-center gap-2 bg-[#2563EB] text-white text-sm font-semibold rounded-md hover:bg-[#1D4ED8] transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/shop"
              className="mt-3 w-full h-10 inline-flex items-center justify-center text-sm font-medium text-[#475569] hover:text-[#0B162C] transition-colors"
            >
              Continue Shopping
            </Link>

            <p className="mt-4 pt-4 border-t border-[#F1F5F9] text-xs text-[#64748B] leading-relaxed">
              Free insured delivery applies automatically to all orders above ₹15,000.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
