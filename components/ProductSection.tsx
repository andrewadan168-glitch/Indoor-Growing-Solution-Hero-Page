import React from 'react';
import { ProductSeries } from '../types';
import { ChevronRight, CheckCircle2 } from 'lucide-react';

interface ProductSectionProps {
  product: ProductSeries;
}

export const ProductSection: React.FC<ProductSectionProps> = ({ product }) => {
  const isRightAligned = product.alignment === 'right';

  return (
    <section id={product.id} className="relative py-24 md:py-32 bg-trolDark border-t border-white/5 overflow-hidden group">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className={`order-2 ${isRightAligned ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="flex items-center gap-3 mb-6">
            <span className={`h-px w-12 bg-${product.themeColor}-500`}></span>
            <span className={`text-${product.themeColor}-400 uppercase tracking-widest font-semibold text-sm`}>
              {product.name}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {product.tagline}
          </h2>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <ul className="grid grid-cols-1 gap-4 mb-10">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className={`w-6 h-6 text-${product.themeColor}-500 shrink-0 mt-0.5`} />
                <span className="text-gray-300 font-light">{feature}</span>
              </li>
            ))}
          </ul>

          <button className={`group flex items-center gap-2 text-white font-medium border-b border-white/30 pb-1 hover:border-${product.themeColor}-500 hover:text-${product.themeColor}-400 transition-all`}>
            Discover {product.name}
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Image Content */}
        <div className={`order-1 ${isRightAligned ? 'lg:order-1' : 'lg:order-2'} relative`}>
           {/* Abstract Decorative Elements */}
           <div className={`absolute -inset-4 bg-${product.themeColor}-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-full`}></div>
           
           <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 transform transition-transform duration-700 group-hover:scale-[1.02]">
             <img 
               src={product.imageUrl} 
               alt={product.name} 
               className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           </div>
        </div>

      </div>
    </section>
  );
};