import React, { createContext, useReducer, ReactNode, useMemo, useState } from 'react';
import { CartItem, Product } from '../types';

// Define action types for the reducer
type CartAction =
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'INCREMENT_QUANTITY'; payload: string }
  | { type: 'DECREMENT_QUANTITY'; payload: string }
  | { type: 'CLEAR_CART' };

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  pendingItem: CartItem | null;
  setPendingItem: (item: CartItem | null) => void;
  confirmPendingItem: () => void;
  cancelPendingItem: () => void;
  pendingRemovalItem: CartItem | null;
  setPendingRemovalItem: (item: CartItem | null) => void;
  confirmRemoval: () => void;
  cancelRemoval: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

// Reducer function to handle cart state changes
const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItemIndex = state.findIndex(
        (item) => item.id === action.payload.id
      );

      if (existingItemIndex > -1) {
        const updatedCart = [...state];
        updatedCart[existingItemIndex].quantity += action.payload.quantity;
        return updatedCart;
      } else {
        return [...state, action.payload];
      }
    }

    case 'REMOVE_FROM_CART': {
      return state.filter((item) => item.id !== action.payload);
    }

    case 'INCREMENT_QUANTITY': {
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    case 'DECREMENT_QUANTITY': {
      const item = state.find((item) => item.id === action.payload);
      
      if (item && item.quantity > 1) {
        return state.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        // Don't auto-remove, will be handled by confirmation
        return state;
      }
    }

    case 'CLEAR_CART': {
      return [];
    }

    default:
      return state;
  }
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, dispatch] = useReducer(cartReducer, []);
  const [pendingItem, setPendingItemState] = useState<CartItem | null>(null);
  const [pendingRemovalItem, setPendingRemovalItemState] = useState<CartItem | null>(null);

  const addToCart = (item: CartItem) => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const incrementQuantity = (productId: string) => {
    dispatch({ type: 'INCREMENT_QUANTITY', payload: productId });
  };

  const decrementQuantity = (productId: string) => {
    const item = cartItems.find((item) => item.id === productId);
    
    if (item && item.quantity === 1) {
      // Show confirmation before removing
      setPendingRemovalItemState(item);
    } else if (item && item.quantity > 1) {
      dispatch({ type: 'DECREMENT_QUANTITY', payload: productId });
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setPendingItem = (item: CartItem | null) => {
    setPendingItemState(item);
  };

  const confirmPendingItem = () => {
    if (pendingItem) {
      addToCart(pendingItem);
      setPendingItemState(null);
    }
  };

  const cancelPendingItem = () => {
    setPendingItemState(null);
  };

  const setPendingRemovalItem = (item: CartItem | null) => {
    setPendingRemovalItemState(item);
  };

  const confirmRemoval = () => {
    if (pendingRemovalItem) {
      removeFromCart(pendingRemovalItem.id);
      setPendingRemovalItemState(null);
    }
  };

  const cancelRemoval = () => {
    setPendingRemovalItemState(null);
  };

  const totalItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    totalItems,
    totalPrice,
    pendingItem,
    setPendingItem,
    confirmPendingItem,
    cancelPendingItem,
    pendingRemovalItem,
    setPendingRemovalItem,
    confirmRemoval,
    cancelRemoval,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};