import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size?: string } }
  | { type: 'REMOVE_ITEM'; payload: { productId: number; size?: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: number; quantity: number; size?: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' };

interface CartContextValue {
  state: CartState;
  addItem: (product: Product, size?: string) => void;
  removeItem: (productId: number, size?: string) => void;
  updateQuantity: (productId: number, quantity: number, size?: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size } = action.payload;
      const key = `${product.id}-${size ?? 'default'}`;
      const existingIndex = state.items.findIndex(
        (item) => `${item.product.id}-${item.size ?? 'default'}` === key
      );
      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1,
        };
        return { ...state, items: updatedItems };
      }
      return {
        ...state,
        items: [...state.items, { product, quantity: 1, size }],
      };
    }
    case 'REMOVE_ITEM': {
      const { productId, size } = action.payload;
      const key = `${productId}-${size ?? 'default'}`;
      return {
        ...state,
        items: state.items.filter(
          (item) => `${item.product.id}-${item.size ?? 'default'}` !== key
        ),
      };
    }
    case 'UPDATE_QUANTITY': {
      const { productId, quantity, size } = action.payload;
      const key = `${productId}-${size ?? 'default'}`;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) => `${item.product.id}-${item.size ?? 'default'}` !== key
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          `${item.product.id}-${item.size ?? 'default'}` === key
            ? { ...item, quantity }
            : item
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    case 'OPEN_CART':
      return { ...state, isOpen: true };
    case 'CLOSE_CART':
      return { ...state, isOpen: false };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  const addItem = useCallback((product: Product, size?: string) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, size } });
  }, []);

  const removeItem = useCallback((productId: number, size?: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, size } });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number, size?: string) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity, size } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const toggleCart = useCallback(() => {
    dispatch({ type: 'TOGGLE_CART' });
  }, []);

  const openCart = useCallback(() => {
    dispatch({ type: 'OPEN_CART' });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: 'CLOSE_CART' });
  }, []);

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleCart,
        openCart,
        closeCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
