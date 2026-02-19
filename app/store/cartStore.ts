import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MenuItem } from '../data/menu';

export interface CartItem extends MenuItem {
    quantity: number;
}

export interface OrderRecord {
    id: string;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    serviceFee: number;
    total: number;
    timestamp: number;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    isConfirming: boolean;
    orders: OrderRecord[];
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    addToCart: (item: MenuItem, quantity?: number) => void;
    removeFromCart: (itemId: string) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getItemCount: () => number;
    setConfirming: (v: boolean) => void;
    saveOrder: () => OrderRecord | null;
    getOrders: () => OrderRecord[];
}

export const DELIVERY_FEE = 25;
export const SERVICE_FEE_RATE = 0.05; // 5% platform fee

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            isConfirming: false,
            orders: [],
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen, isConfirming: false })),
            openCart: () => set({ isOpen: true, isConfirming: false }),
            closeCart: () => set({ isOpen: false, isConfirming: false }),
            addToCart: (item, quantity = 1) => {
                set((state) => {
                    const existingItem = state.items.find((i) => i.id === item.id);
                    if (existingItem) {
                        return {
                            items: state.items.map((i) =>
                                i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
                            ),
                        };
                    }
                    return { items: [...state.items, { ...item, quantity }] };
                });
            },
            removeFromCart: (itemId) => {
                set((state) => {
                    const existingItem = state.items.find((i) => i.id === itemId);
                    if (existingItem && existingItem.quantity > 1) {
                        return {
                            items: state.items.map((i) =>
                                i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
                            ),
                        };
                    }
                    return { items: state.items.filter((i) => i.id !== itemId) };
                });
            },
            clearCart: () => set({ items: [] }),
            getCartTotal: () => {
                const { items } = get();
                return items.reduce((total, item) => total + item.price * item.quantity, 0);
            },
            getItemCount: () => {
                const { items } = get();
                return items.reduce((count, item) => count + item.quantity, 0);
            },
            setConfirming: (v) => set({ isConfirming: v }),
            saveOrder: () => {
                const { items, getCartTotal } = get();
                if (items.length === 0) return null;

                const subtotal = getCartTotal();
                const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE * 100) / 100;
                const order: OrderRecord = {
                    id: `DD-${Date.now().toString(36).toUpperCase()}`,
                    items: [...items],
                    subtotal,
                    deliveryFee: DELIVERY_FEE,
                    serviceFee,
                    total: subtotal + DELIVERY_FEE + serviceFee,
                    timestamp: Date.now(),
                };

                set((state) => ({
                    orders: [order, ...state.orders],
                    items: [],
                }));

                return order;
            },
            getOrders: () => get().orders,
        }),
        {
            name: 'dinedash-cart',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                items: state.items,
                orders: state.orders,
            }),
        }
    )
);
