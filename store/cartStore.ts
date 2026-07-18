import { create } from "zustand";

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

// Helper function to calculate total price
const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const useCart = create<CartState>((set) => ({
  items: [],
  total: 0,

  addItem: (newItem) =>
    set((state) => {
      const existingItemIndex = state.items.findIndex(
        (item) => item.productId === newItem.productId,
      );

      let updatedItems;

      if (existingItemIndex > -1) {
        // If item exists, increase its quantity
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item,
        );
      } else {
        // If item is new, add it to the array
        updatedItems = [...state.items, newItem];
      }

      return {
        items: updatedItems,
        total: calculateTotal(updatedItems),
      };
    }),

  removeItem: (productId) =>
    set((state) => {
      const updatedItems = state.items.filter(
        (item) => item.productId !== productId,
      );
      return {
        items: updatedItems,
        total: calculateTotal(updatedItems),
      };
    }),

  updateQuantity: (productId, quantity) =>
    set((state) => {
      // Prevent negative or zero quantities from breaking layout
      if (quantity <= 0) {
        const updatedItems = state.items.filter(
          (item) => item.productId !== productId,
        );
        return { items: updatedItems, total: calculateTotal(updatedItems) };
      }

      const updatedItems = state.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      );

      return {
        items: updatedItems,
        total: calculateTotal(updatedItems),
      };
    }),

  clearCart: () => set({ items: [], total: 0 }),
}));
