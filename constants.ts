import { Category, MenuItem, Order, OrderStatus, DeliveryMethod } from './types';

export const INITIAL_MENU: MenuItem[] = [
  // Daily Specials
  {
    id: 'ds1',
    name: 'Souris d’Agneau Confite',
    description: 'Thym, romarin, purée maison au beurre demi-sel.',
    price: 24.00,
    category: Category.FRENCH,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    available: true,
    isDailySpecial: true
  },
  {
    id: 'ds2',
    name: 'Risotto aux St Jacques',
    description: 'Crème de safran, parmesan affiné 24 mois.',
    price: 22.50,
    category: Category.FRENCH,
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    available: true,
    isDailySpecial: true
  },
  // Pizzas
  {
    id: 'p1',
    name: 'Margherita',
    description: 'Sauce tomate, mozzarella fior di latte, basilic frais.',
    price: 12.00,
    category: Category.PIZZA,
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    available: true
  },
  {
    id: 'p2',
    name: 'Regina',
    description: 'Sauce tomate, mozzarella, jambon blanc, champignons frais.',
    price: 14.50,
    category: Category.PIZZA,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    available: true
  },
  {
    id: 'p3',
    name: 'Truffe & Burrata',
    description: 'Crème de truffe, burrata entière, roquette.',
    price: 19.00,
    category: Category.PIZZA,
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    available: true
  },
  // French
  {
    id: 'f1',
    name: 'Tartare de Bœuf Charolais',
    description: 'Préparé au couteau, frites maison.',
    price: 18.00,
    category: Category.FRENCH,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?auto=format&fit=crop&w=800&q=80',
    available: true
  },
  // Desserts
  {
    id: 'd1',
    name: 'Tiramisu Classico',
    description: 'Recette traditionnelle au café.',
    price: 8.00,
    category: Category.DESSERT,
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    available: true
  },
  {
    id: 'd2',
    name: 'Mi-cuit au Chocolat',
    description: 'Cœur coulant, glace vanille artisanale.',
    price: 9.00,
    category: Category.DESSERT,
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476d?auto=format&fit=crop&w=800&q=80',
    available: true
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'CMD-001',
    customerName: 'Jean Dupont',
    customerPhone: '06 12 34 56 78',
    customerAddress: '12 Rue de la Gare, 78620',
    items: [
      { ...INITIAL_MENU[2], quantity: 2 }, // 2 Margheritas
      { ...INITIAL_MENU[6], quantity: 1 }  // 1 Tiramisu
    ],
    total: 32.00,
    status: OrderStatus.NEW,
    method: DeliveryMethod.DELIVERY,
    timestamp: Date.now() - 1000 * 60 * 5 // 5 mins ago
  },
  {
    id: 'CMD-002',
    customerName: 'Sophie Martin',
    customerPhone: '06 98 76 54 32',
    items: [
      { ...INITIAL_MENU[0], quantity: 1 } // Souris d'agneau
    ],
    total: 24.00,
    status: OrderStatus.PREPARING,
    method: DeliveryMethod.TAKEOUT,
    timestamp: Date.now() - 1000 * 60 * 25 // 25 mins ago
  }
];

export const DELIVERY_ZONES = ['78620', '78160', '78750']; // L'Etang-la-Ville, Marly, Mareil