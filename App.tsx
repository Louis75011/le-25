import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { AdminDashboard } from './components/AdminDashboard';
import { INITIAL_MENU, MOCK_ORDERS } from './constants';
import { MenuItem, CartItem, Order, OrderStatus, DeliveryMethod } from './types';
import { v4 as uuidv4 } from 'uuid'; 
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

// Simple ID generator to avoid adding 'uuid' to package.json for this demo
const generateId = () => Math.random().toString(36).substr(2, 9);

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'admin'>('home');
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [notification, setNotification] = useState<string | null>(null);

  // Cart Logic
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setNotification(`"${item.name}" ajouté au panier`);
    setTimeout(() => setNotification(null), 3000);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = (details: { method: DeliveryMethod; name: string; phone: string; address?: string }) => {
    const newOrder: Order = {
      id: `CMD-${Math.floor(Math.random() * 10000)}`,
      customerName: details.name,
      customerPhone: details.phone,
      customerAddress: details.address,
      items: [...cart],
      total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
      status: OrderStatus.NEW,
      method: details.method,
      timestamp: Date.now()
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    alert('Merci ! Votre commande a été reçue. Vous recevrez une confirmation par SMS.');
  };

  // Admin Logic
  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const toggleMenuItem = (id: string) => {
    setMenu(prev => prev.map(item => item.id === id ? { ...item, available: !item.available } : item));
  };

  return (
    <div className="min-h-screen bg-[#121212] font-sans text-white pb-20">
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        currentView={currentView}
        onChangeView={setCurrentView}
      />

      {/* Hero Section (Only on Home) */}
      {currentView === 'home' && (
        <>
          <div className="relative h-96 w-full overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/30 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4 shadow-black drop-shadow-lg">Le 25</h1>
              <p className="text-xl md:text-2xl font-light text-gray-200 max-w-2xl">
                Cuisine maison & Produits frais
              </p>
              <div className="mt-8 flex gap-4">
                <span className="bg-brand-red px-4 py-1 rounded text-sm font-bold">L'Étang-la-Ville</span>
              </div>
            </div>
          </div>

          {/* About & Info Section */}
          <div className="bg-brand-gray border-y border-white/5 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-4">À Propos</h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Situé en plein cœur de l’Etang-la-ville, <span className="text-brand-red font-bold">Le 25</span> vous propose une cuisine maison élaborée à partir de produits frais et de saison. 
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    Le restaurant se transforme tous les mercredi et samedi après-midi en agréable <span className="italic text-white">salon de thé</span> pour une petite pause gourmande.
                  </p>
                </div>
                <div className="bg-black/30 p-6 rounded-lg border border-white/10">
                  <h4 className="font-serif font-bold text-lg mb-4 flex items-center gap-2">
                    <Clock size={18} className="text-brand-red" />
                    Horaires d'ouverture
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex justify-between border-b border-white/5 pb-2">
                      <span>Lundi - Mardi</span>
                      <span>Fermé</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                      <span>Mercredi</span>
                      <span>12:00-14:30 | Salon de thé | 19:00-22:30</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                      <span>Jeudi - Vendredi</span>
                      <span>12:00-14:30 | 19:00-22:30</span>
                    </li>
                    <li className="flex justify-between border-b border-white/5 pb-2">
                      <span>Samedi</span>
                      <span>12:00-14:30 | Salon de thé | 19:00-23:00</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Dimanche</span>
                      <span>12:00-15:00</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <main>
        {currentView === 'home' ? (
          <Menu menu={menu} onAddToCart={addToCart} />
        ) : (
          <AdminDashboard 
            orders={orders} 
            menu={menu} 
            onUpdateOrderStatus={updateOrderStatus}
            onToggleMenuItem={toggleMenuItem}
          />
        )}
      </main>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white text-black px-6 py-3 rounded-full shadow-xl z-[60] flex items-center animate-bounce">
          <span className="font-medium">{notification}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          <div className="flex flex-col items-center md:items-start">
            <p className="font-serif text-3xl font-bold mb-2">Le 25</p>
            <p className="text-brand-red text-xs uppercase tracking-widest mb-4">Restaurant & Salon de thé</p>
            <p className="text-gray-500 text-sm">
              Cuisine authentique au cœur de l'Étang-la-Ville.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm">Nous contacter</h4>
            <div className="flex items-start gap-3 text-gray-400 text-sm">
              <MapPin size={18} className="mt-0.5 flex-shrink-0" />
              <span>25 rue Jean Mermoz<br/>78620 L'Etang-la-Ville, France</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <Phone size={18} />
              <a href="tel:+33134515430" className="hover:text-white transition-colors">+33 1 34 51 54 30</a>
            </div>
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <Mail size={18} />
              <a href="mailto:contact@le25.fr" className="hover:text-white transition-colors">contact@le25.fr</a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start">
             <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Navigation</h4>
             <ul className="space-y-2 text-sm text-gray-400">
               <li><button onClick={() => setCurrentView('home')} className="hover:text-brand-red">Accueil</button></li>
               <li><button onClick={() => setCurrentView('home')} className="hover:text-brand-red">Notre Carte</button></li>
               <li><button onClick={() => setIsCartOpen(true)} className="hover:text-brand-red">Commander en ligne</button></li>
               <li><button onClick={() => setCurrentView('admin')} className="hover:text-brand-red">Espace Pro</button></li>
             </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center">
            <p className="text-xs text-gray-600">&copy; 2026 Restaurant Le 25. Design par Louis Rouanet.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;