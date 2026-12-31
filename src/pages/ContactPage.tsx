import { useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';

const showrooms = [
  {
    city: 'Bengaluru Flagship',
    address: '100 Feet Road, Indiranagar, Bengaluru 560038',
    hours: 'Daily, 10:30 AM – 8:30 PM',
    phone: '+91 80 4000 9900',
  },
  {
    city: 'Mumbai Pavilion',
    address: 'Linking Road, Bandra West, Mumbai 400050',
    hours: 'Daily, 11:00 AM – 9:00 PM',
    phone: '+91 22 4000 8820',
  },
  {
    city: 'Kochi Experience Studio',
    address: 'MG Road, Ernakulam, Kochi 682016',
    hours: 'Mon – Sat, 10:00 AM – 8:30 PM',
    phone: '+91 484 400 7710',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium text-[#2563EB] mb-2">Concierge Support</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] tracking-tight">
            Contact MYG
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] max-w-xl">
            Speak with our appliance specialists regarding specifications, bulk home-suite orders, or installation scheduling.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Form */}
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-7 sm:p-9">
          <h2 className="font-display text-2xl font-semibold text-[#0B162C] mb-6">
            Send an Inquiry
          </h2>

          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#EEF2FF] text-[#2563EB] inline-flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#0B162C]">
                Message Received
              </h3>
              <p className="text-sm text-[#475569] max-w-sm mx-auto">
                Thank you, {name}. Our concierge team will respond to {email} within one business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-4 h-10 px-5 border border-[#CBD5E1] text-sm font-medium rounded-md text-[#0B162C] hover:border-[#0B162C] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1.5">Topic</label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm border border-[#CBD5E1] rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
                >
                  <option>Product Inquiry</option>
                  <option>Order & Delivery Status</option>
                  <option>Installation & Warranty</option>
                  <option>Home Suite / Architect Quote</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1.5">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can assist you..."
                  className="w-full p-3.5 text-sm border border-[#CBD5E1] rounded-md focus:border-[#2563EB] focus:outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="h-11 px-7 bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors cursor-pointer"
              >
                Submit Message
              </button>
            </form>
          )}
        </section>

        {/* Showrooms */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3 text-sm">
            <h2 className="font-display text-lg font-semibold text-[#0B162C]">Direct Line</h2>
            <p className="flex items-center gap-2.5 text-[#334155]">
              <Phone className="w-4 h-4 text-[#2563EB]" />
              <span className="tabular-nums">+91 80 4000 9900</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#334155]">
              <Mail className="w-4 h-4 text-[#2563EB]" />
              <span>concierge@mygappliances.in</span>
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg divide-y divide-[#F1F5F9]">
            {showrooms.map((s) => (
              <div key={s.city} className="p-6">
                <h3 className="font-display text-base font-semibold text-[#0B162C]">{s.city}</h3>
                <p className="mt-1.5 flex items-start gap-2 text-xs text-[#475569]">
                  <MapPin className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{s.address}</span>
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs text-[#475569]">
                  <Clock className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>{s.hours}</span>
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs text-[#475569] tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>{s.phone}</span>
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
