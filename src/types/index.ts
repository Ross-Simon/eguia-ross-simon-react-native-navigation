// Product type - represents items in our store
export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image: string | number; // Added image field (can be URL or local require)
}

// CartItem type - represents products in the cart with quantity
export interface CartItem extends Product {
  quantity: number;
}

// Theme types
export type ThemeMode = 'light' | 'dark';

export interface Theme {
  mode: ThemeMode;
  colors: {
    background: string;
    card: string;
    text: string;
    subText: string;
    primary: string;
    border: string;
    danger: string;
    success: string;
  };
}

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
};