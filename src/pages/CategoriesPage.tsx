import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { ProductVisual } from '../components/ProductVisual';

export function CategoriesPage() {
  return (
    <div className="bg-[#F6F8FB] min-h-[75vh]">
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium text-[#2563EB] mb-2">Department Directory</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] tracking-tight">
            All 12 Product Categories
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] max-w-2xl">
            Explore our complete range of personal electronics, home entertainment, climate control, and kitchen appliances engineered for enduring reliability.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className="group bg-white border border-[#E2E8F0] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col"
              >
                <ProductVisual
                  image={cat.image}
                  illustration={cat.illustration}
                  alt={cat.name}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-1.5 tabular-nums">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{count} products</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#0B162C] group-hover:text-[#2563EB] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed flex-1">
                    {cat.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-sm font-medium text-[#0B162C] group-hover:text-[#2563EB] transition-colors">
                    Explore {cat.shortName}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
