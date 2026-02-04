export enum Category {
  PIZZA = 'Pizzas',
  FRENCH = 'Plats Français',
  SALAD = 'Salades',
  DESSERT = 'Desserts',
  DRINK = 'Boissons'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  available: boolean;
  isDailySpecial?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export enum OrderStatus {
  NEW = 'Nouveau',
  PREPARING = 'En préparation',
  READY = 'Prêt',
  DELIVERED = 'Livré/Récupéré'
}

export enum DeliveryMethod {
  TAKEOUT = 'A Emporter',
  DELIVERY = 'Livraison'
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  method: DeliveryMethod;
  timestamp: number;
}