export type CategoryId =
  | 'all'
  | 'mezze'
  | 'kebabs'
  | 'pide'
  | 'sides'
  | 'desserts';

export type DietaryTag = 'Signature' | 'Spicy' | 'Vegetarian' | 'Wood-Fired' | 'Halal' | 'For 2';

export interface MenuItem {
  id: string;
  name: string;
  turkishName: string;
  category: Exclude<CategoryId, 'all'>;
  description: string;
  price: number;
  image: string;
  tags: DietaryTag[];
  prepTime: string;
  portion?: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
  popular?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  note: string;
}

export type OrderType = 'delivery' | 'pickup' | 'dine-in';
export type PaymentMethod = 'Cash' | 'Card on Arrival' | 'InstaPay / Mobile Wallet';

export interface CustomerDetails {
  name: string;
  phone: string;
  orderType: OrderType;
  area: string;
  address: string;
  pickupTime: string;
  tableNumber: string;
  partySize: string;
  paymentMethod: PaymentMethod;
  orderNotes: string;
}
