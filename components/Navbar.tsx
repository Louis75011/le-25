import React from 'react';
import { ShoppingBag, LayoutDashboard, Home } from './Icons';
import { Button } from './Button';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  currentView: 'home' | 'admin';
  onChangeView: (view: 'home' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, currentView, onChangeView }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-brand-black/95 backdrop-blur-sm border-b border-white/10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onChangeView('home')}
          >
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-white tracking-wider">Le 25</span>
              <span className="text-[10px] text-brand-red uppercase tracking-widest text-center">Restaurant</span>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={() => onChangeView(currentView === 'home' ? 'admin' : 'home')}
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Toggle Admin"
            >
              {currentView === 'home' ? <LayoutDashboard size={20} /> : <Home size={20} />}
            </button>

            {currentView === 'home' && (
              <Button 
                variant="primary" 
                onClick={onOpenCart} 
                className="relative flex items-center gap-2"
              >
                <ShoppingBag size={20} />
                <span className="hidden sm:inline">Mon Panier</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-brand-red text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};