// Define TypeScript types for our application

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'pizza' | 'burger' | 'drink' | 'side';
  subcategory?: 'classic' | 'gourmet' | 'specialty';
  popular?: boolean;
  customizable?: boolean;
  options?: MenuItemOption[];
}

export interface MenuItemOption {
  id: string;
  name: string;
  price: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedOptions?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  image: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
}

export interface PaymentIntent {
  clientSecret: string;
}