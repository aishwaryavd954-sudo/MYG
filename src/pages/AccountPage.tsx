import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Package, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, formatShortDate } from '../utils/format';

export function AccountPage() {
  const { profile, updateProfile, orders, wishlistCount } = useStore();
  const [form, setForm] = useState(profile);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[75vh] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-9">
          <p className="text-xs font-medium text-[#2563EB] mb-1">Member Portal</p>
          <h1 className="font-display text-3xl font-semibold text-[#0B162C] tracking-tight">
            My Account
          </h1>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Demo profile and order history stored locally in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Profile Details */}
          <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#F1F5F9]">
              <User className="w-5 h-5 text-[#2563EB]" />
              <h2 className="font-display text-xl font-semibold text-[#0B162C]">Profile & Address</h2>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">Street Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">PIN Code</label>
                  <input
                    type="text"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-md tabular-nums focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-11 bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors cursor-pointer"
              >
                Save Preferences
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#F1F5F9] flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-[#475569]">
                <Heart className="w-4 h-4 text-[#2563EB]" />
                Saved Wishlist
              </span>
              <Link to="/wishlist" className="font-semibold text-[#0B162C] hover:text-[#2563EB] tabular-nums">
                {wishlistCount} items
              </Link>
            </div>
          </section>

          {/* Order History */}
          <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#F1F5F9]">
              <Package className="w-5 h-5 text-[#2563EB]" />
              <h2 className="font-display text-xl font-semibold text-[#0B162C]">
                Order History ({orders.length})
              </h2>
            </div>

            {orders.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm text-[#64748B]">You have not placed any demo orders yet.</p>
                <Link
                  to="/shop"
                  className="mt-5 h-10 px-5 inline-flex items-center justify-center bg-[#2563EB] text-white text-sm font-medium rounded-md hover:bg-[#1D4ED8] transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-[#E2E8F0]">
                {orders.map((order) => (
                  <article key={order.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-semibold text-[#0B162C]">
                          Order {order.id}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Placed on {formatShortDate(order.placedAt)} · {order.city}
                        </p>
                      </div>
                      <span className="font-display text-lg font-semibold text-[#0B162C] tabular-nums">
                        {formatINR(order.total)}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1 text-sm text-[#475569]">
                      {order.items.map((item) => (
                        <li key={item.productId} className="flex justify-between gap-4">
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span className="tabular-nums">{formatINR(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
