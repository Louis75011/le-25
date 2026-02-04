import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Bike, ShoppingBag } from './Icons';
import { CartItem, DeliveryMethod } from '../types';
import { Button } from './Button';
import { DELIVERY_ZONES } from '../constants';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (details: { method: DeliveryMethod; name: string; phone: string; address?: string }) => void;
}

export const Cart: React.FC<CartProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem,
  onCheckout 
}) => {
  const [method, setMethod] = useState<DeliveryMethod>(DeliveryMethod.TAKEOUT);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [zip, setZip] = useState('');
  const [error, setError] = useState('');

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setError('Nom et téléphone requis.');
      return;
    }
    if (method === DeliveryMethod.DELIVERY) {
      if (!address || !zip) {
        setError('Adresse requise pour la livraison.');
        return;
      }
      if (!DELIVERY_ZONES.some(z => zip.startsWith(z))) {
        setError("Désolé, nous ne livrons pas encore dans cette zone. Veuillez choisir 'À Emporter'.");
        return;
      }
    }
    setError('');
    onCheckout({ method, name, phone, address: method === DeliveryMethod.DELIVERY ? `${address} ${zip}` : undefined });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex pl-10 pointer-events-none">
        <div className="w-full pointer-events-auto bg-brand-gray border-l border-white/10 flex flex-col h-full shadow-2xl">
          
          <div className="flex items-center justify-between px-4 py-6 border-b border-white/10">
            <h2 className="text-xl font-serif font-bold text-white">Votre Panier</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <ShoppingBag size={48} className="mb-4 opacity-50" />
                <p>Votre panier est vide.</p>
                <Button variant="outline" className="mt-4" onClick={onClose}>Voir la carte</Button>
              </div>
            ) : (
              <div className="space-y-6">
                <ul className="divide-y divide-white/10">
                  {items.map((item) => (
                    <li key={item.id} className="py-4 flex">
                      <div className="flex-shrink-0 w-16 h-16 rounded overflow-hidden">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="ml-4 flex-1 flex flex-col justify-between">
                        <div className="flex justify-between">
                          <h3 className="text-sm font-medium text-white">{item.name}</h3>
                          <p className="text-sm font-medium text-brand-red">{item.price.toFixed(2)} €</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-white/20 rounded">
                            <button 
                              className="p-1 hover:bg-white/10" 
                              onClick={() => onUpdateQuantity(item.id, -1)}
                            >
                              <Minus size={14} />
                            </button>
                            <span className="px-2 text-sm">{item.quantity}</span>
                            <button 
                              className="p-1 hover:bg-white/10"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button 
                            className="text-gray-500 hover:text-red-500 transition-colors"
                            onClick={() => onRemoveItem(item.id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="bg-black/30 p-4 rounded-lg space-y-4">
                  <h3 className="font-bold text-white mb-2">Méthode de réception</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      className={`flex flex-col items-center p-3 rounded border ${method === DeliveryMethod.TAKEOUT ? 'border-brand-red bg-brand-red/10 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
                      onClick={() => setMethod(DeliveryMethod.TAKEOUT)}
                    >
                      <ShoppingBag size={20} className="mb-1" />
                      <span className="text-sm">A Emporter</span>
                    </button>
                    <button
                      type="button"
                      className={`flex flex-col items-center p-3 rounded border ${method === DeliveryMethod.DELIVERY ? 'border-brand-red bg-brand-red/10 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
                      onClick={() => setMethod(DeliveryMethod.DELIVERY)}
                    >
                      <Bike size={20} className="mb-1" />
                      <span className="text-sm">Livraison</span>
                    </button>
                  </div>

                  <form id="checkout-form" onSubmit={handleSubmit} className="space-y-3 pt-2">
                    <input 
                      type="text" 
                      placeholder="Votre Nom" 
                      required 
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:border-brand-red focus:outline-none"
                    />
                    <input 
                      type="tel" 
                      placeholder="Téléphone" 
                      required 
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:border-brand-red focus:outline-none"
                    />
                    
                    {method === DeliveryMethod.DELIVERY && (
                      <>
                        <input 
                          type="text" 
                          placeholder="Adresse complète" 
                          required 
                          value={address}
                          onChange={e => setAddress(e.target.value)}
                          className="w-full bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:border-brand-red focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Code Postal (ex: 78620)" 
                            required 
                            value={zip}
                            onChange={e => setZip(e.target.value)}
                            className="w-1/2 bg-transparent border border-white/20 rounded px-3 py-2 text-sm focus:border-brand-red focus:outline-none"
                          />
                          <div className="w-1/2 text-xs text-gray-400 flex items-center">
                            Rayon limité (L'Etang-la-Ville + 5km)
                          </div>
                        </div>
                      </>
                    )}
                  </form>
                  {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 px-4 py-6 bg-black/20">
            <div className="flex justify-between text-base font-medium text-white mb-4">
              <p>Total</p>
              <p>{total.toFixed(2)} €</p>
            </div>
            <Button 
              type="submit" 
              form="checkout-form"
              disabled={items.length === 0} 
              className="w-full"
            >
              Commander
            </Button>
            <p className="mt-4 text-center text-xs text-gray-500">
              Paiement sécurisé via Stripe (Simulation)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};