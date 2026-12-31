import { Link } from 'react-router-dom';
import { Globe, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { MygWordmark } from './Navbar';

export function Footer() {
  return (
    <footer className="bg-[#0B162C] text-white border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="space-y-4">
            <Link to="/" aria-label="MYG Home">
              <MygWordmark light />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Curated digital appliances and architectural home electronics engineered for calmer, smarter living across India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MYG on Instagram"
                className="w-9 h-9 rounded-md border border-slate-700 inline-flex items-center justify-center text-slate-300 hover:text-white hover:border-[#2563EB] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MYG on YouTube"
                className="w-9 h-9 rounded-md border border-slate-700 inline-flex items-center justify-center text-slate-300 hover:text-white hover:border-[#2563EB] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://myg.example.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MYG Global Portal"
                className="w-9 h-9 rounded-md border border-slate-700 inline-flex items-center justify-center text-slate-300 hover:text-white hover:border-[#2563EB] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-white transition-colors">
                  All 12 Categories
                </Link>
              </li>
              <li>
                <Link to="/shop?collection=bestseller" className="hover:text-white transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/shop?collection=new" className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop?collection=offer" className="hover:text-white transition-colors">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Customer Care</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About MYG
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-white transition-colors">
                  Orders & Account
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Showrooms
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Flagship Concierge</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <span>MYG Flagship Pavilion, 100 Feet Road, Indiranagar, Bengaluru 560038</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a href="tel:+918040009900" className="hover:text-white transition-colors tabular-nums">
                  +91 80 4000 9900
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a href="mailto:concierge@mygappliances.in" className="hover:text-white transition-colors">
                  concierge@mygappliances.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MYG Digital Appliances Pvt. Ltd. All rights reserved.</p>
          <p>Demonstration storefront · Prices listed in INR inclusive of GST.</p>
        </div>
      </div>
    </footer>
  );
}
