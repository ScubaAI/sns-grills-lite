export interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export const CART_STORAGE_KEY = 'sns-grills-cart';
