import React, { useState } from 'react';
import { MenuItem, Category } from '../types';
import { Button } from './Button';
import { ChefHat } from './Icons';

interface MenuProps {
  menu: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

export const Menu: React.FC<MenuProps> = ({ menu, onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'ALL'>('ALL');

  const dailySpecials = menu.filter(item => item.isDailySpecial && item.available);
  const standardMenu = menu.filter(item => !item.isDailySpecial && item.available);

  const filteredItems = activeCategory === 'ALL' 
    ? standardMenu 
    : standardMenu.filter(item => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Daily Specials Section */}
      {dailySpecials.length > 0 && (
        <div className="mb-16">
          <div className="flex flex-col items-center gap-2 mb-8 justify-center">
            <div className="flex items-center gap-2">
              <ChefHat className="text-brand-red" size={32} />
              <h2 className="text-3xl font-serif font-bold text-center">Suggestions du Chef</h2>
            </div>
            <span className="text-gray-400 uppercase tracking-widest text-sm font-bold">(Plats du jour)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dailySpecials.map(item => (
              <div key={item.id} className="group relative bg-brand-gray rounded-xl overflow-hidden border border-white/5 hover:border-brand-red/50 transition-colors shadow-lg">
                <div className="absolute top-4 right-4 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                  Plat du Jour
                </div>
                <div className="aspect-w-16 aspect-h-9 h-64 overflow-hidden">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-serif">{item.name}</h3>
                    <span className="text-brand-red font-bold text-lg">{item.price.toFixed(2)} €</span>
                  </div>
                  <p className="text-gray-400 mb-6">{item.description}</p>
                  <Button onClick={() => onAddToCart(item)} className="w-full">
                    Ajouter au panier
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Categories Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-10 sticky top-20 z-40 py-4 bg-[#121212]/95 backdrop-blur">
        <button
          onClick={() => setActiveCategory('ALL')}
          className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === 'ALL' ? 'bg-white text-black' : 'bg-brand-gray text-gray-400 hover:text-white'}`}
        >
          Tout
        </button>
        {Object.values(Category).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat ? 'bg-white text-black' : 'bg-brand-gray text-gray-400 hover:text-white'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-brand-gray rounded-lg overflow-hidden border border-white/5 hover:border-white/20 transition-all flex flex-col">
            <div className="h-48 overflow-hidden">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold font-serif">{item.name}</h3>
                <span className="text-brand-red font-bold">{item.price.toFixed(2)} €</span>
              </div>
              <p className="text-gray-400 text-sm mb-4 flex-1">{item.description}</p>
              <Button variant="secondary" size="sm" onClick={() => onAddToCart(item)} className="w-full">
                Ajouter
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};