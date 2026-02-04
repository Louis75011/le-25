import React, { useState } from 'react';
import { MenuItem, Order, OrderStatus, Category, DeliveryMethod } from '../types';
import { Button } from './Button';
import { Clock, CheckCircle, Truck, RefreshCw, EyeOff, Eye } from 'lucide-react';

interface AdminDashboardProps {
  orders: Order[];
  menu: MenuItem[];
  onUpdateOrderStatus: (id: string, status: OrderStatus) => void;
  onToggleMenuItem: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ orders, menu, onUpdateOrderStatus, onToggleMenuItem }) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'menu'>('orders');

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.NEW: return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case OrderStatus.PREPARING: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case OrderStatus.READY: return 'bg-green-500/20 text-green-400 border-green-500/50';
      case OrderStatus.DELIVERED: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const sortedOrders = [...orders].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-2xl font-serif font-bold">Tableau de Bord Gérant</h1>
        <div className="bg-brand-gray p-1 rounded-lg flex">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'orders' ? 'bg-brand-red text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Commandes en cours
          </button>
          <button 
            onClick={() => setActiveTab('menu')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'menu' ? 'bg-brand-red text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Gestion Carte
          </button>
        </div>
      </div>

      {activeTab === 'orders' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
             {Object.values(OrderStatus).map(status => {
               const count = orders.filter(o => o.status === status).length;
               return (
                 <div key={status} className="bg-brand-gray p-4 rounded-lg border border-white/5">
                   <div className="text-gray-400 text-sm mb-1">{status}</div>
                   <div className="text-2xl font-bold">{count}</div>
                 </div>
               )
             })}
          </div>

          <div className="bg-brand-gray rounded-lg overflow-hidden border border-white/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-black/30 text-gray-400 text-sm uppercase">
                    <th className="p-4">Heure</th>
                    <th className="p-4">Client</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Statut</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {sortedOrders.map(order => (
                    <tr key={order.id} className="hover:bg-white/5">
                      <td className="p-4 text-sm text-gray-300">
                        {new Date(order.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </td>
                      <td className="p-4">
                        <div className="font-bold">{order.customerName}</div>
                        <div className="text-xs text-gray-400">{order.customerPhone}</div>
                        {order.method === DeliveryMethod.DELIVERY && (
                          <div className="text-xs text-gray-400 italic max-w-xs truncate">{order.customerAddress}</div>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold ${order.method === DeliveryMethod.DELIVERY ? 'bg-purple-900/30 text-purple-300' : 'bg-blue-900/30 text-blue-300'}`}>
                          {order.method === DeliveryMethod.DELIVERY ? <Truck size={12}/> : <Clock size={12}/>}
                          {order.method}
                        </span>
                      </td>
                      <td className="p-4 font-mono">{order.total.toFixed(2)} €</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          {order.status === OrderStatus.NEW && (
                            <Button size="sm" onClick={() => onUpdateOrderStatus(order.id, OrderStatus.PREPARING)}>
                              Accepter
                            </Button>
                          )}
                          {order.status === OrderStatus.PREPARING && (
                            <Button size="sm" variant="secondary" onClick={() => onUpdateOrderStatus(order.id, OrderStatus.READY)}>
                              Prêt ?
                            </Button>
                          )}
                          {order.status === OrderStatus.READY && (
                            <Button size="sm" variant="outline" onClick={() => onUpdateOrderStatus(order.id, OrderStatus.DELIVERED)}>
                              Terminer
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-brand-gray rounded-lg p-6 border border-white/5">
          <h3 className="text-lg font-bold mb-4 text-white">Disponibilité des plats</h3>
          <div className="space-y-8">
            {Object.values(Category).map(category => (
              <div key={category}>
                <h4 className="text-brand-red font-bold mb-3 border-b border-white/10 pb-2">{category}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {menu.filter(item => item.category === category).map(item => (
                    <div key={item.id} className={`p-4 rounded border flex justify-between items-center transition-all ${item.available ? 'border-white/10 bg-black/20' : 'border-red-900/50 bg-red-900/10 opacity-70'}`}>
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.price.toFixed(2)} €</div>
                      </div>
                      <button 
                        onClick={() => onToggleMenuItem(item.id)}
                        className={`p-2 rounded-full ${item.available ? 'text-green-400 hover:bg-green-400/10' : 'text-red-400 hover:bg-red-400/10'}`}
                        title={item.available ? "Marquer épuisé" : "Marquer disponible"}
                      >
                        {item.available ? <Eye size={20} /> : <EyeOff size={20} />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};