import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: string; // product id
    name: string;
    price: number;
    imageUrl: string;
    size: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: string, size: string) => void;
    updateQuantity: (id: string, size: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    getCartTotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (item) => set((state) => {
                const existingItem = state.items.find(
                    (i) => i.id === item.id && i.size === item.size
                );

                if (existingItem) {
                    return {
                        items: state.items.map((i) =>
                            (i.id === item.id && i.size === item.size)
                                ? { ...i, quantity: i.quantity + 1 }
                                : i
                        ),
                        isOpen: true,
                    };
                }

                return {
                    items: [...state.items, { ...item, quantity: 1 }],
                    isOpen: true,
                };
            }),

            removeItem: (id, size) => set((state) => ({
                items: state.items.filter((i) => !(i.id === id && i.size === size)),
            })),

            updateQuantity: (id, size, quantity) => set((state) => ({
                items: state.items.map((i) =>
                    (i.id === id && i.size === size)
                        ? { ...i, quantity }
                        : i
                ).filter(i => i.quantity > 0),
            })),

            clearCart: () => set({ items: [] }),

            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

            getCartTotal: () => {
                const state = get();
                return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
            },
        }),
        {
            name: 'nimu-cart-storage',
        }
    )
);
