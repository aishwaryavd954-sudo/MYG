import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { studioImages } from '../data/media';

const pillars = [
  {
    number: '01',
    title: 'Curated Selection',
    description:
      'Every smartphone, OLED display, and kitchen appliance is evaluated for acoustic quietness, energy efficiency, and enduring material craftsmanship.',
  },
  {
    number: '02',
    title: 'Direct Warranty Confidence',
    description:
      'All orders ship factory-sealed with transparent GST invoicing and authorized brand warranties valid across service centres nationwide.',
  },
  {
    number: '03',
    title: 'White-Glove Installation',
    description:
      'Trained engineers handle television wall-mounting, calibration, refrigerator placement, and front-load plumbing checks on scheduled visits.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#F6F8FB]">
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-medium text-[#2563EB] mb-2">About MYG</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0B162C] leading-[1.1] tracking-tight text-balance">
              Quiet Technology for Considered Living.
            </h1>
            <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-xl">
              Founded with a belief that electronics should elevate daily rooms rather than clutter them, MYG curates flagship personal devices and architectural home appliances with transparent Indian pricing and thoughtful doorstep service.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="h-11 px-6 inline-flex items-center justify-center gap-2 bg-[#0B162C] text-white text-sm font-semibold rounded-md hover:bg-[#14223D] transition-colors"
              >
                Explore Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="h-11 px-6 inline-flex items-center justify-center border border-[#CBD5E1] text-[#0B162C] text-sm font-medium rounded-md hover:border-[#0B162C] transition-colors"
              >
                Visit a Showroom
              </Link>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#0B162C]">
            <img
              src={studioImages.heroLivingRoom}
              alt="MYG flagship showroom living environment"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-16 border-b border-[#E2E8F0]">
          {[
            { value: '12', label: 'Appliance Departments' },
            { value: '45+', label: 'Global Partner Brands' },
            { value: '180+', label: 'Cities Covered' },
            { value: '4.8 / 5', label: 'Customer Satisfaction' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[#64748B]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="bg-white border border-[#E2E8F0] rounded-lg p-7">
              <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                {pillar.number}.
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#0B162C]">
                {pillar.title}
              </h2>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
