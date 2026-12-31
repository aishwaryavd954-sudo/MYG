import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { productById } from '../data/products';
import { OrderRecord } from '../types/store';
import { formatINR } from '../utils/format';

export function CheckoutPage() {
  const {
    cart,
    profile,
    cartSubtotal,
    cartDiscount,
    shippingFee,
    estimatedGst,
    cartTotal,
    placeOrder,
  } = useStore();

  const [customerName, setCustomerName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [city, setCity] = useState(profile.city);
  const [state, setState] = useState(profile.state);
  const [pincode, setPincode] = useState(profile.pincode);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card-demo' | 'cod'>('upi');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const enriched = cart
    .map((item) => {
      const product = productById.get(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (confirmedOrder) {
    return (
      <div className="bg-[#F6F8FB] min-h-[75vh] py-14 px-4">
        <div className="max-w-2xl mx-auto bg-white border border-[#E2E8F0] rounded-lg p-8 sm:p-10">
          <div className="flex items-center gap-3 text-[#2563EB] mb-3">
            <CheckCircle2 className="w-6 h-6" />
            <span className="text-sm font-semibold">Demo Order Confirmed</span>
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#0B162C]">
            Order {confirmedOrder.id} Placed
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Preparing shipment for <span className="font-medium text-[#0B162C]">{confirmedOrder.customerName}</span> in {confirmedOrder.city}. A simulated confirmation receipt has been stored in your Account History.
          </p>

          <div className="mt-7 pt-6 border-t border-[#E2E8F0]">
            <h2 className="text-xs font-semibold text-[#64748B] mb-3">Items Ordered</h2>
            <ul className="divide-y divide-[#F1F5F9]">
              {confirmedOrder.items.map((item) => (
                <li key={item.productId} className="py-2.5 flex justify-between text-sm gap-4">
                  <span className="text-[#0B162C]">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-[#0B162C] tabular-nums shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex justify-between items-baseline">
              <span className="font-display text-base font-semibold text-[#0B162C]">Total Amount</span>
              <span className="font-display text-2xl font-semibold text-[#0B162C] tabular-nums">
                {formatINR(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-md bg-[#F6F8FB] text-xs text-[#475569] leading-relaxed">
            <strong>Delivery Address:</strong> {confirmedOrder.address}, {confirmedOrder.city}, {confirmedOrder.state} — {confirmedOrder.pincode}
            <br />
            <strong>Payment Mode (Demo):</strong>{' '}
            {confirmedOrder.paymentMethod === 'cod'
              ? 'Cash on Delivery'
              : confirmedOrder.paymentMethod === 'upi'
              ? 'UPI Instant (Simulated)'
              : 'Credit / Debit Card (Simulated)'}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/account"
              className="h-11 px-6 inline-flex items-center justify-center bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors"
            >
              View Order History
            </Link>
            <Link
              to="/shop"
              className="h-11 px-6 inline-flex items-center justify-center border border-[#CBD5E1] text-[#0B162C] text-sm font-medium rounded-md hover:border-[#0B162C] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (enriched.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-[#0B162C]">No items ready for checkout</h1>
        <p className="mt-2 text-sm text-[#64748B]">Add an appliance to your cart before proceeding to checkout.</p>
        <Link
          to="/shop"
          className="mt-6 h-11 px-6 inline-flex items-center justify-center bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors"
        >
          Shop Appliances
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
      setError('Please complete all required delivery fields.');
      return;
    }
    setError('');
    const record = placeOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      paymentMethod,
    });
    setConfirmedOrder(record);
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[75vh] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0B162C] mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="font-display text-3xl font-semibold text-[#0B162C] tracking-tight mb-6">
          Demonstration Checkout
        </h1>

        <div className="mb-8 flex items-start gap-3 p-4 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-sm text-[#1E3A8A]">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#2563EB]" />
          <p>
            This is a demonstration checkout experience. Do not enter real payment credentials—no charges are processed and no card numbers are collected.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div className="space-y-6">
            {/* Delivery Information */}
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#0B162C] mb-5">
                Delivery Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">Street Address *</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#475569] mb-1.5">State *</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#475569] mb-1.5">PIN Code *</label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-md tabular-nums focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Option Selector (Demo Only) */}
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#0B162C] mb-4">
                Payment Method (Demo Selection)
              </h2>
              <div className="space-y-3">
                {[
                  {
                    id: 'upi',
                    title: 'UPI Instant Transfer (Simulated)',
                    desc: 'Preview instant UPI confirmation flow with zero real payment.',
                  },
                  {
                    id: 'card-demo',
                    title: 'Credit / Debit Card Gateway (Simulated)',
                    desc: 'Preview card gateway handoff — no card number required.',
                  },
                  {
                    id: 'cod',
                    title: 'Cash on Delivery (COD)',
                    desc: 'Pay at your doorstep upon appliance inspection and delivery.',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-4 rounded-md border cursor-pointer transition-colors ${
                      paymentMethod === opt.id
                        ? 'border-[#2563EB] bg-[#F8FAFF]'
                        : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.id}
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id as 'upi' | 'card-demo' | 'cod')}
                      className="mt-1 accent-[#2563EB]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0B162C]">{opt.title}</p>
                      <p className="text-xs text-[#64748B] mt-0.5">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
            </div>
          </div>

          {/* Sticky Order Summary */}
          <aside className="bg-white border border-[#E2E8F0] rounded-lg p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold text-[#0B162C] pb-4 border-b border-[#F1F5F9]">
              Order Summary
            </h2>

            <ul className="mt-4 divide-y divide-[#F1F5F9] max-h-64 overflow-y-auto pr-1">
              {enriched.map(({ product, quantity }) => (
                <li key={product.id} className="py-2.5 flex justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-[#0B162C] truncate">{product.name}</p>
                    <p className="text-xs text-[#64748B] tabular-nums">Qty {quantity}</p>
                  </div>
                  <span className="font-medium text-[#0B162C] tabular-nums shrink-0">
                    {formatINR(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#475569]">Subtotal</dt>
                <dd className="tabular-nums font-medium">{formatINR(cartSubtotal)}</dd>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-[#2563EB]">
                  <dt>Discount Savings</dt>
                  <dd className="tabular-nums font-medium">−{formatINR(cartDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[#475569]">Delivery</dt>
                <dd className="tabular-nums font-medium">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </dd>
              </div>
              <div className="flex justify-between text-xs text-[#64748B]">
                <dt>GST Included (18%)</dt>
                <dd className="tabular-nums">{formatINR(estimatedGst)}</dd>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] flex justify-between items-baseline">
                <dt className="font-display text-base font-semibold text-[#0B162C]">Total Payable</dt>
                <dd className="font-display text-2xl font-semibold text-[#0B162C] tabular-nums">
                  {formatINR(cartTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-6 w-full h-12 bg-[#2563EB] text-white text-sm font-semibold rounded-md hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Place Demo Order — {formatINR(cartTotal)}
            </button>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
              <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>Ready to connect to Razorpay / Stripe in production.</span>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
