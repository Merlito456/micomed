
import React from 'react';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Plus } from 'lucide-react';

const ProductSection: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-900 mb-4">
              Our Featured Medical Solutions
            </h2>
            <p className="text-slate-600">
              Browse our curated selection of high-performance medical devices designed for modern clinical requirements.
            </p>
          </div>
          <button className="text-blue-600 font-bold flex items-center gap-2 hover:underline">
            View All Products <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-slate-50 rounded-3xl p-4 border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-slate-200">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">{product.category}</p>
              <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {product.name}
              </h3>
              <ul className="space-y-1 mb-6">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="text-xs text-slate-500 flex items-center gap-2">
                    <div className="w-1 h-1 bg-slate-300 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white border border-slate-200 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                <ShoppingCart className="w-4 h-4" />
                Request Specs
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
